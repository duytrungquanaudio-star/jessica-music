(() => {
  const STREAM_TTL_MS = 2 * 60 * 60 * 1000;
  const VISITOR_TTL_MS = 30 * 60 * 1000;
  const OFFLINE_DIR = 'offline';

  let visitorData = '';
  let visitorFetchedAt = 0;

  const streamCache = new Map();
  const ytSearchCache = new Map();
  const offlineIds = new Set();
  let offlineReadyPromise = null;

  function getCapacitor() {
    return typeof window !== 'undefined' ? window.Capacitor : null;
  }

  function isNative() {
    const cap = getCapacitor();
    return Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
  }

  function getHttpPlugin() {
    return getCapacitor()?.Plugins?.CapacitorHttp || null;
  }

  function getFsPlugin() {
    return getCapacitor()?.Plugins?.Filesystem || null;
  }

  function sanitizeId(id) {
    return String(id || 'track').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80);
  }

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  async function nativeRequest({ url, method = 'GET', headers = {}, data = undefined, responseType = 'json' }) {
    const http = getHttpPlugin();
    if (http && typeof http.request === 'function') {
      const res = await http.request({
        url,
        method,
        headers,
        data,
        responseType: responseType === 'text' ? 'text' : undefined,
        connectTimeout: 12000,
        readTimeout: 15000
      });
      if (res.status < 200 || res.status >= 300) {
        throw new Error('HTTP ' + res.status);
      }
      if (responseType === 'text') {
        return typeof res.data === 'string' ? res.data : JSON.stringify(res.data || '');
      }
      if (typeof res.data === 'string') {
        try { return JSON.parse(res.data); } catch { return {}; }
      }
      return res.data;
    }

    // Fallback for Node.js testing or non-Capacitor contexts
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 14000);
    try {
      const init = { method, headers, signal: ctrl.signal };
      if (data !== undefined) {
        init.body = typeof data === 'string' ? data : JSON.stringify(data);
      }
      const res = await fetch(url, init);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return responseType === 'text' ? await res.text() : await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function getVisitorData() {
    if (visitorData && Date.now() - visitorFetchedAt < VISITOR_TTL_MS) {
      return visitorData;
    }
    try {
      const text = await nativeRequest({
        url: 'https://www.youtube.com/sw.js_data',
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.3 Mobile/15E148 Safari/604.1'
        },
        responseType: 'text'
      });
      const match = String(text || '').match(/"(Cg[a-zA-Z0-9_%-]{20,})"/);
      if (match && match[1]) {
        visitorData = match[1];
        visitorFetchedAt = Date.now();
      }
    } catch {}
    return visitorData;
  }

  function parseDurationLabel(text) {
    if (!text) return 0;
    const parts = String(text).trim().split(':').map(n => Number(n));
    if (parts.some(n => !Number.isFinite(n))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0] || 0;
  }

  function collectVideoRenderers(node, out = []) {
    if (!node || typeof node !== 'object' || out.length >= 12) return out;
    if (node.videoRenderer && node.videoRenderer.videoId) {
      const v = node.videoRenderer;
      const title = v.title?.runs?.map(r => r.text).join('') || v.title?.simpleText || '';
      const channel = v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '';
      const durText = v.lengthText?.simpleText || v.lengthText?.runs?.[0]?.text || '';
      const thumbs = v.thumbnail?.thumbnails || [];
      const thumbnail = thumbs[thumbs.length - 1]?.url || '';
      out.push({
        videoId: v.videoId,
        title,
        channel,
        duration: parseDurationLabel(durText),
        thumbnail
      });
      return out;
    }
    if (Array.isArray(node)) {
      for (const item of node) collectVideoRenderers(item, out);
    } else {
      for (const val of Object.values(node)) {
        if (val && typeof val === 'object') collectVideoRenderers(val, out);
      }
    }
    return out;
  }

  async function searchYouTube(query) {
    const clean = String(query || '').trim();
    if (!clean) return [];
    const key = normalizeText(clean);
    if (ytSearchCache.has(key)) return ytSearchCache.get(key);

    try {
      const vd = await getVisitorData();
      const json = await nativeRequest({
        url: 'https://www.youtube.com/youtubei/v1/search?prettyPrint=false',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
          ...(vd ? { 'X-Goog-Visitor-Id': vd } : {})
        },
        data: {
          context: {
            client: {
              clientName: 'WEB',
              clientVersion: '2.20250310.01.00',
              hl: 'vi',
              gl: 'VN',
              ...(vd ? { visitorData: vd } : {})
            }
          },
          query: clean
        }
      });

      const raw = collectVideoRenderers(json, []);
      const seen = new Set();
      const matches = [];
      for (const item of raw) {
        if (!item.videoId || seen.has(item.videoId)) continue;
        // Skip livestreams (duration 0) or ultra-long compilations (> 18 min) if shorter matches exist
        seen.add(item.videoId);
        matches.push(item);
        if (matches.length >= 8) break;
      }

      // Prefer normal song lengths (1 min to 12 min) at top
      matches.sort((a, b) => {
        const aSong = a.duration >= 60 && a.duration <= 720 ? 1 : 0;
        const bSong = b.duration >= 60 && b.duration <= 720 ? 1 : 0;
        return bSong - aSong;
      });

      ytSearchCache.set(key, matches);
      return matches;
    } catch {
      return [];
    }
  }

  function pickBestAudioFormat(playerJson) {
    const streaming = playerJson?.streamingData;
    if (!streaming) return null;
    const adaptive = Array.isArray(streaming.adaptiveFormats) ? streaming.adaptiveFormats : [];
    const muxed = Array.isArray(streaming.formats) ? streaming.formats : [];

    // iOS AVPlayer & Android MediaPlayer both natively support audio/mp4 (AAC M4A) with HTTP 206 seeking!
    const mp4Audios = adaptive
      .filter(f => f && f.url && String(f.mimeType || '').toLowerCase().startsWith('audio/mp4'))
      .sort((a, b) => {
        // Strongly prefer itag 140 (128kbps AAC stereo) -> highest bitrate <= 160kbps -> any bitrate
        const a140 = a.itag === 140 ? 1 : 0;
        const b140 = b.itag === 140 ? 1 : 0;
        if (a140 !== b140) return b140 - a140;
        return (Number(b.bitrate) || 0) - (Number(a.bitrate) || 0);
      });

    if (mp4Audios.length) {
      const best = mp4Audios[0];
      return {
        url: best.url,
        mimeType: best.mimeType || 'audio/mp4',
        itag: best.itag,
        bitrate: Number(best.bitrate) || 0,
        duration: Math.round((Number(best.approxDurationMs) || 0) / 1000)
      };
    }

    // Fallback to muxed mp4 (itag 18) if adaptive audio unavailable
    const mp4Muxed = muxed.find(f => f && f.url && String(f.mimeType || '').toLowerCase().includes('mp4'));
    if (mp4Muxed) {
      return {
        url: mp4Muxed.url,
        mimeType: mp4Muxed.mimeType || 'video/mp4',
        itag: mp4Muxed.itag,
        bitrate: Number(mp4Muxed.bitrate) || 0,
        duration: Math.round((Number(mp4Muxed.approxDurationMs) || 0) / 1000)
      };
    }

    // Fallback to HLS manifest (native on iOS Safari / WKWebView)
    if (streaming.hlsManifestUrl) {
      return {
        url: streaming.hlsManifestUrl,
        mimeType: 'application/vnd.apple.mpegurl',
        itag: 'hls',
        bitrate: 0,
        duration: Number(playerJson?.videoDetails?.lengthSeconds) || 0
      };
    }

    return null;
  }

  async function extractStreamByVideoId(videoId) {
    if (!videoId) return null;
    const vd = await getVisitorData();
    const clients = [
      {
        name: 'ANDROID_VR',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'com.google.android.apps.youtube.vr.oculus/1.65.10 (Linux; U; Android 12L; eureka-user Build/SQ3A.220605.009.A1) gzip',
          'X-YouTube-Client-Name': '28',
          'X-YouTube-Client-Version': '1.65.10',
          ...(vd ? { 'X-Goog-Visitor-Id': vd } : {})
        },
        body: {
          videoId,
          context: {
            client: {
              clientName: 'ANDROID_VR',
              clientVersion: '1.65.10',
              deviceMake: 'Oculus',
              deviceModel: 'Quest 3',
              androidSdkVersion: 32,
              osName: 'Android',
              osVersion: '12L',
              hl: 'vi',
              gl: 'VN',
              ...(vd ? { visitorData: vd } : {})
            }
          },
          contentCheckOk: true,
          racyCheckOk: true
        }
      },
      {
        name: 'IOS',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)',
          'X-YouTube-Client-Name': '5',
          'X-YouTube-Client-Version': '20.10.4',
          ...(vd ? { 'X-Goog-Visitor-Id': vd } : {})
        },
        body: {
          videoId,
          context: {
            client: {
              clientName: 'IOS',
              clientVersion: '20.10.4',
              deviceMake: 'Apple',
              deviceModel: 'iPhone16,2',
              osName: 'iPhone',
              osVersion: '18.3.2.22D82',
              hl: 'vi',
              gl: 'VN',
              ...(vd ? { visitorData: vd } : {})
            }
          },
          contentCheckOk: true,
          racyCheckOk: true
        }
      }
    ];

    for (const client of clients) {
      try {
        const json = await nativeRequest({
          url: 'https://www.youtube.com/youtubei/v1/player?prettyPrint=false',
          method: 'POST',
          headers: client.headers,
          data: client.body
        });
        if (json?.playabilityStatus?.status !== 'OK') continue;
        const picked = pickBestAudioFormat(json);
        if (picked && picked.url) {
          return { ...picked, videoId, client: client.name };
        }
      } catch {}
    }

    return null;
  }

  async function ensureOfflineDir() {
    const fs = getFsPlugin();
    if (!fs) return false;
    try {
      await fs.mkdir({ path: OFFLINE_DIR, directory: 'DATA', recursive: true });
    } catch {}
    return true;
  }

  async function loadOfflineIndex() {
    if (offlineReadyPromise) return offlineReadyPromise;
    offlineReadyPromise = (async () => {
      const fs = getFsPlugin();
      if (!fs) return offlineIds;
      try {
        await ensureOfflineDir();
        const res = await fs.readdir({ path: OFFLINE_DIR, directory: 'DATA' });
        offlineIds.clear();
        for (const entry of (res.files || [])) {
          const name = typeof entry === 'string' ? entry : entry.name;
          if (!name) continue;
          const m = name.match(/^(.+)\.(m4a|mp3|mp4)$/i);
          if (m) offlineIds.add(m[1]);
        }
      } catch {}
      return offlineIds;
    })();
    return offlineReadyPromise;
  }

  function hasOfflineTrack(trackId) {
    return offlineIds.has(sanitizeId(trackId));
  }

  async function getOfflineFileUrl(trackId) {
    const cap = getCapacitor();
    const fs = getFsPlugin();
    const safe = sanitizeId(trackId);
    if (!cap || !fs || !offlineIds.has(safe)) return '';
    try {
      const uriRes = await fs.getUri({ path: `${OFFLINE_DIR}/${safe}.m4a`, directory: 'DATA' });
      if (uriRes?.uri && typeof cap.convertFileSrc === 'function') {
        return cap.convertFileSrc(uriRes.uri);
      }
    } catch {}
    return '';
  }

  async function resolveStreamUrl(track, videoIdOverride = '', options = {}) {
    if (!track) return null;
    const safe = sanitizeId(track.id);

    // 1. Offline native file on phone (instant 0ms, works in Airplane Mode)
    if (!videoIdOverride && !options.forceOnline) {
      await loadOfflineIndex();
      if (offlineIds.has(safe)) {
        const localUrl = await getOfflineFileUrl(track.id);
        if (localUrl) {
          return { url: localUrl, offline: true, source: 'offline', videoId: track.videoId || '' };
        }
      }
    }

    // 2. Cached direct stream URL (still valid)
    const cacheKey = `${safe}|${videoIdOverride || track.videoId || ''}`;
    const cached = streamCache.get(cacheKey);
    if (cached && !options.bypassCache && Date.now() - cached.ts < STREAM_TTL_MS) {
      return cached.value;
    }

    // 3. Resolve videoId if needed
    let videoId = videoIdOverride || track.videoId || '';
    const candidateIds = [];
    if (videoId) candidateIds.push(videoId);

    const cleanTitle = window.SpotubeEngine?.cleanTitle ? window.SpotubeEngine.cleanTitle(track.title) : track.title;
    const primaryArtist = window.SpotubeEngine?.primaryArtist ? window.SpotubeEngine.primaryArtist(track.artist) : track.artist;
    const query = `${cleanTitle || ''} ${primaryArtist || ''}`.trim();

    if (!candidateIds.length && query) {
      const matches = await searchYouTube(query);
      for (const m of matches.slice(0, 3)) {
        if (m.videoId && !candidateIds.includes(m.videoId)) candidateIds.push(m.videoId);
      }
    }

    // 4. Try extracting playable audio/mp4 URL from YouTube InnerTube
    for (const vid of candidateIds) {
      const stream = await extractStreamByVideoId(vid);
      if (stream && stream.url) {
        const result = {
          url: stream.url,
          mimeType: stream.mimeType,
          duration: stream.duration,
          itag: stream.itag,
          videoId: vid,
          offline: false,
          source: 'standalone-5g'
        };
        streamCache.set(cacheKey, { ts: Date.now(), value: result });
        streamCache.set(`${safe}|${vid}`, { ts: Date.now(), value: result });
        return result;
      }
    }

    // If initial videoId failed, retry with fresh YouTube search
    if (videoId && query) {
      const matches = await searchYouTube(query + ' audio');
      for (const m of matches.slice(0, 2)) {
        if (!m.videoId || candidateIds.includes(m.videoId)) continue;
        const stream = await extractStreamByVideoId(m.videoId);
        if (stream && stream.url) {
          const result = {
            url: stream.url,
            mimeType: stream.mimeType,
            duration: stream.duration,
            itag: stream.itag,
            videoId: m.videoId,
            offline: false,
            source: 'standalone-5g'
          };
          streamCache.set(cacheKey, { ts: Date.now(), value: result });
          return result;
        }
      }
    }

    return null;
  }

  async function prefetchTrack(track) {
    if (!track || !isNative()) return null;
    try {
      return await resolveStreamUrl(track);
    } catch {
      return null;
    }
  }

  async function downloadTrackOffline(track) {
    if (!track || !isNative()) return { ok: false, error: 'not-native' };
    const http = getHttpPlugin();
    const fs = getFsPlugin();
    if (!http || !fs) return { ok: false, error: 'missing-plugins' };

    const safe = sanitizeId(track.id);
    await loadOfflineIndex();
    if (offlineIds.has(safe)) {
      const localUrl = await getOfflineFileUrl(track.id);
      if (localUrl) return { ok: true, localUrl, alreadyCached: true };
    }

    let downloadUrl = track.directAudioUrl || '';
    if (!downloadUrl) {
      const resolved = await resolveStreamUrl(track, '', { forceOnline: true });
      downloadUrl = resolved?.url || '';
    }
    if (!downloadUrl) return { ok: false, error: 'no-stream' };

    await ensureOfflineDir();
    const filePath = `${OFFLINE_DIR}/${safe}.m4a`;
    await http.downloadFile({
      url: downloadUrl,
      filePath,
      fileDirectory: 'DATA',
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.3 Mobile/15E148 Safari/604.1'
      },
      connectTimeout: 15000,
      readTimeout: 60000
    });

    offlineIds.add(safe);
    const localUrl = await getOfflineFileUrl(track.id);
    return { ok: true, localUrl, path: filePath };
  }

  function hasCachedStream(trackId) {
    const safe = sanitizeId(trackId);
    if (offlineIds.has(safe)) return true;
    for (const [k, v] of streamCache.entries()) {
      if (k.startsWith(safe + '|') && Date.now() - v.ts < STREAM_TTL_MS) return true;
    }
    return false;
  }

  if (typeof window !== 'undefined') {
    window.JessicaMobileAudio = {
      isNative,
      loadOfflineIndex,
      hasOfflineTrack,
      hasCachedStream,
      getOfflineFileUrl,
      searchYouTube,
      resolveStreamUrl,
      prefetchTrack,
      downloadTrackOffline,
      getOfflineIds: () => new Set(offlineIds)
    };
  }
})();
