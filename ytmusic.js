(() => {
  const STORAGE_KEY = 'jessica_ytm_state_v1';
  const YT_API = 'https://www.googleapis.com/youtube/v3';
  const YTM_SIGNIN_URL = 'https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fmusic.youtube.com%2F';

  const DEFAULT_STATE = {
    account: null,
    clientId: '',
    likedTracks: [],
    playlists: [],
    artists: [],
    syncedAt: ''
  };

  let state = loadState();
  let batchCancel = false;
  let batchRunning = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        likedTracks: Array.isArray(parsed.likedTracks) ? parsed.likedTracks : [],
        playlists: Array.isArray(parsed.playlists) ? parsed.playlists : [],
        artists: Array.isArray(parsed.artists) ? parsed.artists : []
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    window.dispatchEvent(new CustomEvent('jessica:ytm-changed', { detail: getSummary() }));
  }

  function getSummary() {
    const allTracks = getAllTracks();
    return {
      signedIn: Boolean(state.account?.signedIn),
      account: state.account,
      clientId: state.clientId || '',
      likedCount: state.likedTracks.length,
      playlistCount: state.playlists.length,
      artistCount: state.artists.length,
      totalTracks: allTracks.length,
      syncedAt: state.syncedAt || '',
      batchRunning
    };
  }

  function getAllTracks() {
    const map = new Map();
    for (const t of state.likedTracks) {
      if (t?.id && !map.has(t.id)) map.set(t.id, t);
    }
    for (const pl of state.playlists) {
      for (const t of (pl.tracks || [])) {
        if (t?.id && !map.has(t.id)) map.set(t.id, t);
      }
    }
    return [...map.values()];
  }

  function cleanArtistChannel(name) {
    return String(name || 'YouTube Music').replace(/\s*-\s*Topic$/i, '').replace(/\s*VEVO$/i, '').trim() || 'YouTube Music';
  }

  function makeYtmTrack({ videoId, title, artist, album, seconds, thumbnail }) {
    const vid = String(videoId || '').trim();
    const id = vid ? 'ytm-' + vid : 'ytm-' + Math.random().toString(36).slice(2, 10);
    const art = thumbnail || (vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : '');
    return {
      id,
      videoId: vid,
      title: String(title || 'Untitled').trim(),
      artist: cleanArtistChannel(artist),
      album: String(album || 'YouTube Music').trim(),
      genre: 'YouTube Music',
      seconds: Math.max(0, Number(seconds) || 0),
      artwork: art,
      artworkLarge: vid ? `https://i.ytimg.com/vi/${vid}/maxresdefault.jpg` : art,
      url: vid ? `https://music.youtube.com/watch?v=${vid}` : '',
      source: 'ytmusic'
    };
  }

  function parseIsoDuration(iso) {
    const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i.exec(String(iso || ''));
    if (!m) return 0;
    return (Number(m[1] || 0) * 3600) + (Number(m[2] || 0) * 60) + Number(m[3] || 0);
  }

  function parseClockDuration(txt) {
    const parts = String(txt || '').trim().split(':').map(Number);
    if (!parts.length || parts.some(n => !Number.isFinite(n))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0] || 0;
  }

  function extractPlaylistId(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    try {
      const u = new URL(s);
      const list = u.searchParams.get('list');
      if (list) return list;
    } catch {}
    const m = /[?&]list=([a-zA-Z0-9_-]+)/.exec(s);
    if (m) return m[1];
    if (/^(?:PL|OLAK5uy_|RDCLAK5uy_|UU|LL|LM)[a-zA-Z0-9_-]{8,}$/.test(s)) return s;
    return '';
  }

  function openCenteredPopup(url, title = 'Đăng nhập YouTube Music', w = 480, h = 660) {
    const left = Math.max(0, Math.round((window.screen.width - w) / 2));
    const top = Math.max(0, Math.round((window.screen.height - h) / 2));
    return window.open(
      url,
      'jessica_ytm_signin',
      `width=${w},height=${h},left=${left},top=${top},menubar=no,toolbar=no,location=yes,status=no,resizable=yes,scrollbars=yes`
    );
  }

  // Open Google / YouTube Music sign-in popup (Sora-style window!)
  function openYouTubeSignInWindow() {
    return openCenteredPopup(YTM_SIGNIN_URL, 'Đăng nhập YouTube Music', 470, 650);
  }

  // Official Google OAuth 2.0 sign-in with YouTube Data API v3 readonly scope
  function startGoogleOAuth(clientId) {
    const cid = String(clientId || state.clientId || '').trim();
    if (!cid) {
      openYouTubeSignInWindow();
      return { openedDirectSignIn: true };
    }
    state.clientId = cid;
    saveState();

    const redirectUri = location.origin + location.pathname;
    const authUrl = 'https://accounts.google.com/o/oauth2/v2/auth'
      + '?client_id=' + encodeURIComponent(cid)
      + '&redirect_uri=' + encodeURIComponent(redirectUri)
      + '&response_type=token'
      + '&scope=' + encodeURIComponent('https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email')
      + '&include_granted_scopes=true'
      + '&prompt=select_account'
      + '&state=jessica_ytm_oauth';

    const popup = openCenteredPopup(authUrl, 'Đăng nhập YouTube Music', 480, 660);
    if (!popup) {
      location.href = authUrl;
    }
    return { openedOAuth: true };
  }

  async function ytApiFetch(endpoint, token) {
    const res = await fetch(endpoint, {
      headers: { Authorization: 'Bearer ' + token }
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`YouTube API HTTP ${res.status}: ${errText.slice(0, 120)}`);
    }
    return await res.json();
  }

  async function hydrateVideoDurations(tracks, token) {
    const ids = tracks.map(t => t.videoId).filter(Boolean);
    const durMap = new Map();
    for (let i = 0; i < ids.length; i += 50) {
      try {
        const batch = ids.slice(i, i + 50).join(',');
        const data = await ytApiFetch(`${YT_API}/videos?part=contentDetails&id=${batch}`, token);
        for (const item of (data.items || [])) {
          durMap.set(item.id, parseIsoDuration(item.contentDetails?.duration));
        }
      } catch {}
    }
    for (const t of tracks) {
      if (durMap.has(t.videoId)) t.seconds = durMap.get(t.videoId);
    }
  }

  async function fetchOAuthPlaylistItems(playlistId, token, maxPages = 4) {
    const items = [];
    let pageToken = '';
    for (let page = 0; page < maxPages; page++) {
      const url = `${YT_API}/playlistItems?part=snippet,contentDetails&playlistId=${encodeURIComponent(playlistId)}&maxResults=50`
        + (pageToken ? '&pageToken=' + encodeURIComponent(pageToken) : '');
      const data = await ytApiFetch(url, token);
      for (const it of (data.items || [])) {
        const sn = it.snippet || {};
        const vid = it.contentDetails?.videoId || sn.resourceId?.videoId || '';
        if (!vid || sn.title === 'Deleted video' || sn.title === 'Private video') continue;
        const thumb = sn.thumbnails?.high?.url || sn.thumbnails?.medium?.url || sn.thumbnails?.default?.url || '';
        items.push(makeYtmTrack({
          videoId: vid,
          title: sn.title,
          artist: sn.videoOwnerChannelTitle || sn.channelTitle || 'YouTube Music',
          album: playlistId === 'LL' ? 'Liked Music' : 'YouTube Music',
          thumbnail: thumb
        }));
      }
      pageToken = data.nextPageToken || '';
      if (!pageToken) break;
    }
    return items;
  }

  // Sync full YouTube Music account using Google OAuth 2.0 Access Token
  async function syncWithAccessToken(token, onProgress = () => {}) {
    const tok = String(token || '').trim();
    if (!tok) throw new Error('Thiếu Access Token Google / YouTube.');

    onProgress('Đang xác thực tài khoản Google / YouTube Music…');
    let profile = { name: 'YouTube Music User', email: '', picture: '' };
    try {
      profile = await ytApiFetch('https://www.googleapis.com/oauth2/v2/userinfo', tok);
    } catch {}

    let channelId = '';
    try {
      const ch = await ytApiFetch(`${YT_API}/channels?part=snippet&mine=true`, tok);
      const first = ch.items?.[0];
      if (first) {
        channelId = first.id || '';
        if (!profile.name || profile.name === 'YouTube Music User') profile.name = first.snippet?.title || profile.name;
        if (!profile.picture) profile.picture = first.snippet?.thumbnails?.default?.url || '';
      }
    } catch {}

    onProgress('Đang đồng bộ Liked Songs từ YouTube Music…');
    let liked = [];
    try {
      liked = await fetchOAuthPlaylistItems('LL', tok, 4);
      await hydrateVideoDurations(liked, tok);
    } catch {}

    onProgress('Đang đồng bộ danh sách Playlist YouTube Music…');
    const playlists = [];
    try {
      const plData = await ytApiFetch(`${YT_API}/playlists?part=snippet,contentDetails&mine=true&maxResults=30`, tok);
      for (const pl of (plData.items || [])) {
        const plId = pl.id;
        const plTitle = pl.snippet?.title || 'YouTube Playlist';
        onProgress(`Đang tải playlist “${plTitle}”…`);
        let plTracks = [];
        try {
          plTracks = await fetchOAuthPlaylistItems(plId, tok, 3);
          await hydrateVideoDurations(plTracks, tok);
        } catch {}
        playlists.push({
          id: 'ytmpl-' + plId,
          youtubeId: plId,
          title: plTitle,
          description: pl.snippet?.description || '',
          thumbnail: pl.snippet?.thumbnails?.high?.url || pl.snippet?.thumbnails?.medium?.url || plTracks[0]?.artwork || '',
          trackCount: plTracks.length,
          tracks: plTracks
        });
      }
    } catch {}

    onProgress('Đang đồng bộ nghệ sĩ bạn theo dõi…');
    const artists = [];
    try {
      const subData = await ytApiFetch(`${YT_API}/subscriptions?part=snippet&mine=true&maxResults=50`, tok);
      for (const s of (subData.items || [])) {
        const sn = s.snippet || {};
        if (!sn.title) continue;
        artists.push({
          name: cleanArtistChannel(sn.title),
          channelId: sn.resourceId?.channelId || '',
          avatar: sn.thumbnails?.high?.url || sn.thumbnails?.medium?.url || sn.thumbnails?.default?.url || ''
        });
      }
    } catch {}

    state.account = {
      signedIn: true,
      mode: 'oauth',
      name: profile.name || 'YouTube Music',
      email: profile.email || '',
      avatar: profile.picture || '',
      channelId,
      token: tok
    };
    state.likedTracks = liked;
    state.playlists = playlists;
    state.artists = artists;
    state.syncedAt = new Date().toISOString();
    saveState();
    return getSummary();
  }

  // Compute authentic SAPISIDHASH for YouTube Music WEB_REMIX InnerTube API
  async function computeSapisidHash(cookieStr, origin = 'https://music.youtube.com') {
    const match = /(?:^|;\s*)(?:__Secure-3PAPISID|SAPISID)=([^;]+)/.exec(String(cookieStr || ''));
    if (!match) return '';
    const sapisid = match[1].trim();
    const ts = Math.floor(Date.now() / 1000);
    const input = `${ts} ${sapisid} ${origin}`;
    const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(input));
    const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    return `SAPISIDHASH ${ts}_${hex}`;
  }

  // Extract tracks from YouTube Music WEB_REMIX browse JSON
  function collectYtmBrowseTracks(node, out = [], seen = new Set()) {
    if (!node || typeof node !== 'object') return out;
    const item = node.musicResponsiveListItemRenderer || node.playlistVideoRenderer;
    if (item) {
      let vid = item.playlistItemData?.videoId || item.videoId || '';
      if (!vid && item.flexColumns) {
        for (const col of item.flexColumns) {
          const runs = col?.musicResponsiveListItemFlexColumnRenderer?.text?.runs || [];
          for (const r of runs) {
            if (r?.navigationEndpoint?.watchEndpoint?.videoId) {
              vid = r.navigationEndpoint.watchEndpoint.videoId;
              break;
            }
          }
          if (vid) break;
        }
      }
      if (vid && !seen.has(vid)) {
        seen.add(vid);
        const title = item.flexColumns?.[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs?.map(r => r.text).join('')
          || item.title?.runs?.map(r => r.text).join('')
          || item.title?.simpleText || '';
        const metaRuns = item.flexColumns?.[1]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs || [];
        const artist = metaRuns.map(r => r.text).filter(t => t && t.trim() !== '•' && !/^\d+:\d+$/.test(t.trim()) && !/views|lượt xem|plays/i.test(t))[0]
          || item.shortBylineText?.runs?.[0]?.text || 'YouTube Music';
        const durText = item.fixedColumns?.[0]?.musicResponsiveListItemFixedColumnRenderer?.text?.runs?.[0]?.text
          || item.lengthText?.simpleText || '';
        const thumbs = item.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails || item.thumbnail?.thumbnails || [];
        const thumb = thumbs[thumbs.length - 1]?.url || '';
        if (title) {
          out.push(makeYtmTrack({
            videoId: vid,
            title,
            artist,
            seconds: parseClockDuration(durText),
            thumbnail: thumb
          }));
        }
      }
      return out;
    }
    if (Array.isArray(node)) node.forEach(x => collectYtmBrowseTracks(x, out, seen));
    else Object.values(node).forEach(x => { if (x && typeof x === 'object') collectYtmBrowseTracks(x, out, seen); });
    return out;
  }

  async function ytmInnerTubeRequest(endpoint, browseId, cookieStr, serverBase) {
    const authHeader = cookieStr ? await computeSapisidHash(cookieStr) : '';
    const payload = {
      context: {
        client: {
          clientName: 'WEB_REMIX',
          clientVersion: '1.20250310.01.00',
          hl: 'vi',
          gl: 'VN'
        }
      }
    };
    if (endpoint === 'browse' && browseId) payload.browseId = browseId;

    // 1. Native Mobile App (CapacitorHttp — zero CORS!)
    const capHttp = window.Capacitor?.Plugins?.CapacitorHttp;
    if (capHttp && typeof capHttp.post === 'function') {
      const headers = {
        'Content-Type': 'application/json',
        'Origin': 'https://music.youtube.com',
        'Referer': 'https://music.youtube.com/',
        'X-Origin': 'https://music.youtube.com',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36'
      };
      if (cookieStr) headers.Cookie = cookieStr;
      if (authHeader) headers.Authorization = authHeader;
      const res = await capHttp.post({
        url: `https://music.youtube.com/youtubei/v1/${endpoint}?prettyPrint=false`,
        headers,
        data: payload,
        connectTimeout: 12000,
        readTimeout: 20000
      });
      if (res.status < 200 || res.status >= 300) throw new Error('YTM HTTP ' + res.status);
      return typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
    }

    // 2. Local PC Server proxy (/api/ytm/browse)
    if (serverBase) {
      const res = await fetch(serverBase + '/api/ytm/browse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint, browseId: browseId || '', cookie: cookieStr || '', authorization: authHeader })
      });
      if (!res.ok) throw new Error('Server YTM HTTP ' + res.status);
      return await res.json();
    }

    throw new Error('Để đăng nhập 1 chạm YouTube Music giống Sora, hãy mở bằng App iOS/Android v2.3.0 hoặc bật bản PC Server. Trên Web thuần hãy dùng tab Link Playlist hoặc Google OAuth.');
  }

  async function ytmInnerTubeBrowse(browseId, cookieStr, serverBase) {
    return await ytmInnerTubeRequest('browse', browseId, cookieStr, serverBase);
  }

  function extractAccountInfo(menuJson) {
    let name = 'YouTube Music';
    let email = 'Đã kết nối YouTube Music';
    let avatar = '';
    const walk = node => {
      if (!node || typeof node !== 'object') return;
      if (node.activeAccountHeaderRenderer) {
        const h = node.activeAccountHeaderRenderer;
        const n = h.accountName?.simpleText || h.accountName?.runs?.map(r => r.text).join('');
        const e = h.channelHandle?.simpleText || h.email?.simpleText || h.email?.runs?.map(r => r.text).join('');
        const thumbs = h.accountPhoto?.thumbnails || [];
        if (n) name = n;
        if (e) email = e;
        if (thumbs.length) avatar = thumbs[thumbs.length - 1].url || avatar;
        return;
      }
      if (Array.isArray(node)) node.forEach(walk);
      else Object.values(node).forEach(v => { if (v && typeof v === 'object') walk(v); });
    };
    walk(menuJson);
    return { name, email, avatar };
  }

  function extractLibraryArtists(json) {
    const list = [];
    const seen = new Set();
    const walk = node => {
      if (!node || typeof node !== 'object') return;
      const item = node.musicResponsiveListItemRenderer;
      if (item) {
        const name = item.flexColumns?.[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs?.map(r => r.text).join('') || '';
        const thumbs = item.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails || [];
        const avatar = thumbs[thumbs.length - 1]?.url || '';
        const key = name.toLowerCase().trim();
        if (name && !seen.has(key)) {
          seen.add(key);
          list.push({ name: cleanArtistChannel(name), channelId: '', avatar });
        }
        return;
      }
      if (Array.isArray(node)) node.forEach(walk);
      else Object.values(node).forEach(v => { if (v && typeof v === 'object') walk(v); });
    };
    walk(json);
    return list;
  }

  function hasNativeSoraSignIn(serverBase = '') {
    return Boolean(window.Capacitor?.Plugins?.YouTubeMusicAuth?.signIn || serverBase);
  }

  // 1-Click Sora-style YouTube Music Login (Native iOS/Android sheet OR Windows PC popup window!)
  async function signInSoraStyle(serverBase = '', onProgress = () => {}) {
    const nativePlugin = window.Capacitor?.Plugins?.YouTubeMusicAuth;
    let cookie = '';

    if (nativePlugin && typeof nativePlugin.signIn === 'function') {
      onProgress('Đang mở cửa sổ Đăng nhập YouTube Music…');
      const res = await nativePlugin.signIn();
      cookie = res?.cookie || '';
    } else if (serverBase) {
      onProgress('Đang mở cửa sổ Đăng nhập YouTube Music trên máy tính — hãy đăng nhập tài khoản Google của bạn…');
      const res = await fetch(serverBase + '/api/ytm/login-window', { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.cookie) {
        throw new Error(data?.error || 'Không lấy được phiên đăng nhập YouTube Music.');
      }
      cookie = data.cookie;
    } else {
      throw new Error('NO_NATIVE_BRIDGE');
    }

    if (!cookie) throw new Error('Chưa nhận được phiên đăng nhập YouTube Music.');
    return await syncWithCookie(cookie, serverBase, onProgress);
  }

  // Sync private YouTube Music library using session Cookie (SAPISID)
  async function syncWithCookie(rawCookie, serverBase = '', onProgress = () => {}) {
    const cookie = String(rawCookie || '').trim();
    if (!/(?:SAPISID|__Secure-3PAPISID)=/.test(cookie)) {
      throw new Error('Cookie chưa chứa SAPISID / __Secure-3PAPISID từ music.youtube.com.');
    }

    onProgress('Đang xác thực tài khoản YouTube Music…');
    let accInfo = { name: 'YouTube Music', email: 'Đã kết nối music.youtube.com', avatar: '' };
    try {
      const menuJson = await ytmInnerTubeRequest('account/account_menu', '', cookie, serverBase);
      accInfo = extractAccountInfo(menuJson);
    } catch {}

    onProgress('Đang đồng bộ Liked Songs từ YouTube Music…');
    const likedJson = await ytmInnerTubeBrowse('FEmusic_liked_videos', cookie, serverBase);
    const liked = collectYtmBrowseTracks(likedJson, [], new Set());

    onProgress(`Đã tải ${liked.length} bài Liked Songs. Đang đồng bộ Playlist…`);
    let playlists = [];
    try {
      const plJson = await ytmInnerTubeBrowse('FEmusic_liked_playlists', cookie, serverBase);
      const plIds = new Set();
      const collectPl = node => {
        if (!node || typeof node !== 'object') return;
        const card = node.musicTwoRowItemRenderer;
        if (card?.navigationEndpoint?.browseEndpoint?.browseId?.startsWith('VL')) {
          const bid = card.navigationEndpoint.browseEndpoint.browseId;
          const title = card.title?.runs?.map(r => r.text).join('') || 'Playlist';
          const thumbs = card.thumbnailRenderer?.musicThumbnailRenderer?.thumbnail?.thumbnails || [];
          if (!plIds.has(bid)) {
            plIds.add(bid);
            playlists.push({ browseId: bid, title, thumbnail: thumbs[thumbs.length - 1]?.url || '' });
          }
        }
        if (Array.isArray(node)) node.forEach(collectPl);
        else Object.values(node).forEach(v => { if (v && typeof v === 'object') collectPl(v); });
      };
      collectPl(plJson);
      const hydrated = [];
      for (const pl of playlists.slice(0, 15)) {
        onProgress(`Đang đồng bộ playlist “${pl.title}”…`);
        try {
          const j = await ytmInnerTubeBrowse(pl.browseId, cookie, serverBase);
          const tracks = collectYtmBrowseTracks(j, [], new Set());
          hydrated.push({
            id: 'ytmpl-' + pl.browseId,
            youtubeId: pl.browseId.replace(/^VL/, ''),
            title: pl.title,
            thumbnail: pl.thumbnail || tracks[0]?.artwork || '',
            trackCount: tracks.length,
            tracks
          });
        } catch {}
      }
      playlists = hydrated;
    } catch {}

    let artists = [];
    try {
      onProgress('Đang đồng bộ nghệ sĩ trong thư viện YouTube Music…');
      const artJson = await ytmInnerTubeBrowse('FEmusic_library_corpus_track_artists', cookie, serverBase);
      artists = extractLibraryArtists(artJson);
    } catch {}

    state.account = {
      signedIn: true,
      mode: 'cookie',
      name: accInfo.name || 'YouTube Music',
      email: accInfo.email || 'Đã kết nối music.youtube.com',
      avatar: accInfo.avatar || liked[0]?.artwork || '',
      cookie
    };
    state.likedTracks = liked;
    state.playlists = playlists;
    state.artists = artists;
    state.syncedAt = new Date().toISOString();
    saveState();
    return getSummary();
  }

  // Import ANY YouTube Music / YouTube Playlist URL (works on PC, Mobile, and Web!)
  async function importPlaylistUrl(rawUrl, serverBase = '', onProgress = () => {}) {
    const input = String(rawUrl || '').trim();
    const listId = extractPlaylistId(input);
    if (!listId && !/^https?:\/\/(?:music\.|www\.)?youtube\.com\//i.test(input)) {
      throw new Error('Hãy dán đúng link Playlist hoặc Kênh từ YouTube Music (ví dụ: https://music.youtube.com/playlist?list=...).');
    }

    onProgress('Đang đọc toàn bộ bài hát từ YouTube Music…');
    let title = 'YouTube Music Playlist';
    let tracks = [];

    // 1. Local PC Server (yt-dlp --flat-playlist -J -> fastest, 100% reliable, up to 500 songs!)
    if (serverBase) {
      try {
        const res = await fetch(`${serverBase}/api/ytm/playlist?url=${encodeURIComponent(input)}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.tracks) && data.tracks.length) {
            title = data.title || title;
            tracks = data.tracks.map(t => makeYtmTrack(t));
          }
        }
      } catch {}
    }

    // 2. Native Mobile App (CapacitorHttp -> music.youtube.com InnerTube WEB_REMIX!)
    if (!tracks.length && listId && window.Capacitor?.Plugins?.CapacitorHttp) {
      try {
        const json = await ytmInnerTubeBrowse(listId.startsWith('VL') ? listId : 'VL' + listId, '', '');
        tracks = collectYtmBrowseTracks(json, [], new Set());
        const hdr = json?.header?.musicDetailHeaderRenderer?.title?.runs?.[0]?.text
          || json?.header?.musicResponsiveHeaderRenderer?.title?.runs?.[0]?.text;
        if (hdr) title = hdr;
      } catch {}
    }

    // 3. Web Browser public mirrors (Piped + Invidious — works directly on GitHub Pages!)
    if (!tracks.length && listId) {
      const pipedMirrors = [
        'https://pipedapi.kavin.rocks',
        'https://pipedapi.adminforge.de',
        'https://api.piped.private.coffee'
      ];
      for (const base of pipedMirrors) {
        try {
          const ctrl = new AbortController();
          const tm = setTimeout(() => ctrl.abort(), 6500);
          const res = await fetch(`${base}/playlists/${encodeURIComponent(listId)}`, { signal: ctrl.signal });
          clearTimeout(tm);
          if (!res.ok) continue;
          const data = await res.json();
          if (Array.isArray(data.relatedStreams) && data.relatedStreams.length) {
            title = data.name || title;
            tracks = data.relatedStreams.map(s => {
              const vid = String(s.url || '').replace(/^.*v=/, '').replace(/&.*$/, '');
              return makeYtmTrack({
                videoId: vid,
                title: s.title,
                artist: s.uploaderName || 'YouTube Music',
                seconds: s.duration || 0,
                thumbnail: s.thumbnail || ''
              });
            }).filter(t => t.videoId);
            break;
          }
        } catch {}
      }
      if (!tracks.length) {
        const invMirrors = [
          'https://inv.nadeko.net',
          'https://invidious.nerdvpn.de',
          'https://yt.artemislena.eu'
        ];
        for (const base of invMirrors) {
          try {
            const ctrl = new AbortController();
            const tm = setTimeout(() => ctrl.abort(), 6500);
            const res = await fetch(`${base}/api/v1/playlists/${encodeURIComponent(listId)}`, { signal: ctrl.signal });
            clearTimeout(tm);
            if (!res.ok) continue;
            const data = await res.json();
            if (Array.isArray(data.videos) && data.videos.length) {
              title = data.title || title;
              tracks = data.videos.map(v => makeYtmTrack({
                videoId: v.videoId,
                title: v.title,
                artist: v.author || 'YouTube Music',
                seconds: v.lengthSeconds || 0,
                thumbnail: v.videoThumbnails?.[0]?.url || ''
              })).filter(t => t.videoId);
              break;
            }
          } catch {}
        }
      }
    }

    if (!tracks.length) {
      throw new Error('Không đọc được playlist này từ trình duyệt web (playlist ở chế độ riêng tư hoặc bị chặn CORS). Hãy chuyển playlist sang Công khai/Không công khai, hoặc dùng Đăng nhập Google OAuth / App Mobile / PC.');
    }

    const plObj = {
      id: 'ytmpl-' + (listId || Date.now()),
      youtubeId: listId || '',
      title,
      thumbnail: tracks[0]?.artwork || '',
      trackCount: tracks.length,
      tracks
    };

    const existingIdx = state.playlists.findIndex(p => p.id === plObj.id);
    if (existingIdx >= 0) state.playlists[existingIdx] = plObj;
    else state.playlists.unshift(plObj);

    if (!state.account?.signedIn) {
      state.account = {
        signedIn: true,
        mode: 'playlist',
        name: 'YouTube Music Library',
        email: `${state.playlists.length} playlist đã đồng bộ`,
        avatar: plObj.thumbnail || ''
      };
    }
    state.syncedAt = new Date().toISOString();
    saveState();
    return { playlist: plObj, summary: getSummary() };
  }

  // Import Google Takeout YouTube Music CSV / JSON export
  async function importTakeoutText(filename, text) {
    const clean = String(text || '').trim();
    if (!clean) throw new Error('File trống.');
    const tracks = [];
    const seen = new Set();

    if (filename.toLowerCase().endsWith('.json') || clean.startsWith('[') || clean.startsWith('{')) {
      const parsed = JSON.parse(clean);
      const arr = Array.isArray(parsed) ? parsed : (parsed.tracks || parsed.items || []);
      for (const it of arr) {
        const vid = it.videoId || it.video_id || extractVideoId(it.url || it.titleUrl || '');
        const title = it.title || it.name || '';
        const artist = it.artist || it.artists?.[0]?.name || it.subtitles?.[0]?.name || 'YouTube Music';
        if (!title && !vid) continue;
        const key = vid || (title + '|' + artist).toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        tracks.push(makeYtmTrack({ videoId: vid, title: title || vid, artist, seconds: it.seconds || 0 }));
      }
    } else {
      const lines = clean.split(/\r?\n/).filter(l => l.trim());
      for (let i = 0; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
        if (i === 0 && /video\s*id|title|playlist/i.test(lines[i])) continue;
        const maybeVid = cols.find(c => /^[a-zA-Z0-9_-]{11}$/.test(c)) || '';
        const title = cols.length >= 2 && !/^\d{4}-/.test(cols[1]) ? cols[1] : (cols[0] !== maybeVid ? cols[0] : maybeVid);
        const artist = cols.length >= 3 && !/^\d{4}-/.test(cols[2]) ? cols[2] : 'YouTube Music';
        if (!maybeVid && !title) continue;
        const key = maybeVid || title.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        tracks.push(makeYtmTrack({ videoId: maybeVid, title: title || maybeVid, artist }));
      }
    }

    if (!tracks.length) throw new Error('Không tìm thấy bài hát hợp lệ trong file Takeout.');
    const plObj = {
      id: 'ytmpl-takeout-' + Date.now(),
      youtubeId: '',
      title: filename.replace(/\.(csv|json)$/i, '') || 'YouTube Music Takeout',
      thumbnail: tracks[0]?.artwork || '',
      trackCount: tracks.length,
      tracks
    };
    state.playlists.unshift(plObj);
    if (!state.account?.signedIn) {
      state.account = {
        signedIn: true,
        mode: 'takeout',
        name: 'YouTube Music Library',
        email: 'Đã nhập từ Google Takeout',
        avatar: plObj.thumbnail || ''
      };
    }
    state.syncedAt = new Date().toISOString();
    saveState();
    return { playlist: plObj, summary: getSummary() };
  }

  function extractVideoId(url) {
    const m = /(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/.exec(String(url || ''));
    return m ? m[1] : '';
  }

  // Batch download ALL songs (PC server yt-dlp cache, Mobile native offline FS, or Web IndexedDB!)
  async function batchDownloadAll(tracks, { serverBase = '', getCloudUrl, saveWebOfflineBlob, isAlreadyOffline, onProgress = () => {} } = {}) {
    if (batchRunning) return { alreadyRunning: true };
    const list = (Array.isArray(tracks) && tracks.length ? tracks : getAllTracks()).filter(Boolean);
    if (!list.length) return { done: 0, total: 0, failed: 0 };

    batchRunning = true;
    batchCancel = false;
    window.dispatchEvent(new CustomEvent('jessica:ytm-changed', { detail: getSummary() }));

    const MobileAudio = window.JessicaMobileAudio || null;
    const isNative = Boolean(MobileAudio?.isNative?.());
    let done = 0, failed = 0, skipped = 0;

    for (let i = 0; i < list.length; i++) {
      if (batchCancel) break;
      const t = list[i];
      onProgress({ index: i + 1, total: list.length, done, skipped, failed, title: t.title, artist: t.artist });

      if (isAlreadyOffline && isAlreadyOffline(t.id)) {
        skipped++;
        done++;
        continue;
      }

      try {
        if (serverBase) {
          // PC Server: yt-dlp downloads full studio .m4a into assets/audio/cache
          const q = `${t.title} ${t.artist}`;
          const url = `${serverBase}/api/prefetch?wait=1&id=${encodeURIComponent(t.id)}&v=${encodeURIComponent(t.videoId || '')}&q=${encodeURIComponent(q)}`;
          const res = await fetch(url);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          done++;
        } else if (isNative && MobileAudio?.downloadTrackOffline) {
          // Native iOS / Android: saves offline audio directly into device Filesystem!
          const cloudUrl = getCloudUrl ? getCloudUrl(t) : '';
          await MobileAudio.downloadTrackOffline(cloudUrl ? { ...t, directAudioUrl: cloudUrl } : t);
          done++;
        } else {
          // Web Browser: cache direct CDN .m4a into IndexedDB offline vault
          const cloudUrl = getCloudUrl ? getCloudUrl(t) : '';
          if (cloudUrl && saveWebOfflineBlob) {
            const res = await fetch(cloudUrl);
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const blob = await res.blob();
            await saveWebOfflineBlob(t, blob);
            done++;
          } else {
            failed++;
          }
        }
      } catch {
        failed++;
      }
      onProgress({ index: i + 1, total: list.length, done, skipped, failed, title: t.title, artist: t.artist });
    }

    batchRunning = false;
    window.dispatchEvent(new CustomEvent('jessica:ytm-changed', { detail: getSummary() }));
    return { done, skipped, failed, total: list.length, cancelled: batchCancel };
  }

  function cancelBatchDownload() {
    batchCancel = true;
  }

  async function signOut(serverBase = '') {
    try { await window.Capacitor?.Plugins?.YouTubeMusicAuth?.signOut?.(); } catch {}
    if (serverBase) {
      try { await fetch(serverBase + '/api/ytm/logout', { method: 'POST' }); } catch {}
    }
    state = { ...DEFAULT_STATE, clientId: state.clientId || '' };
    saveState();
  }

  function setClientId(cid) {
    state.clientId = String(cid || '').trim();
    saveState();
  }

  // Handle Google OAuth2 redirect hash (#access_token=...&state=jessica_ytm_oauth)
  function checkOAuthHashRedirect() {
    if (!location.hash || !location.hash.includes('access_token=')) return null;
    const params = new URLSearchParams(location.hash.slice(1));
    const token = params.get('access_token');
    const st = params.get('state');
    if (!token || st !== 'jessica_ytm_oauth') return null;

    // Clean hash from URL bar
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}

    // If opened inside popup, send token to opener window and close popup cleanly
    if (window.opener && window.opener !== window) {
      try {
        window.opener.postMessage({ type: 'jessica:ytm-oauth-token', token }, location.origin);
        window.close();
        return null;
      } catch {}
    }
    return token;
  }

  window.addEventListener('message', ev => {
    if (ev.origin !== location.origin) return;
    if (ev.data?.type === 'jessica:ytm-oauth-token' && ev.data.token) {
      window.dispatchEvent(new CustomEvent('jessica:ytm-token-received', { detail: { token: ev.data.token } }));
    }
  });

  window.JessicaYTMusic = {
    getState: () => state,
    getSummary,
    getAllTracks,
    setClientId,
    hasNativeSoraSignIn,
    signInSoraStyle,
    openYouTubeSignInWindow,
    startGoogleOAuth,
    syncWithAccessToken,
    syncWithCookie,
    importPlaylistUrl,
    importTakeoutText,
    batchDownloadAll,
    cancelBatchDownload,
    signOut,
    checkOAuthHashRedirect
  };
})();
