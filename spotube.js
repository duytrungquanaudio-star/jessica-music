(() => {
  const PIPED_API = 'https://api.piped.private.coffee';
  const ITUNES_API = 'https://itunes.apple.com';
  const LRCLIB_API = 'https://lrclib.net/api';

  const trackSearchCache = new Map();
  const artistSearchCache = new Map();
  const artistCatalogCache = new Map();
  const ytMatchCache = new Map();
  const lyricsCache = new Map();

  const normalizeText = value => String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();

  function upscaleArt(url, size = 600) {
    if (!url) return '';
    return String(url).replace(/\/\d+x\d+bb\.(jpg|png|webp)/i, `/${size}x${size}bb.$1`);
  }

  function cleanTitle(title) {
    return String(title || '')
      .replace(/\s*[\(\[](?:feat\.?|ft\.?|official|mv|audio|lyrics?|original soundtrack).*?[\)\]]/gi, '')
      .replace(/[‘’'""|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitArtists(artistStr) {
    const raw = String(artistStr || '').trim();
    if (!raw) return [];
    const parts = raw
      .split(/\s*(?:,|&|feat\.?|ft\.?|x)\s+/i)
      .map(s => s.trim())
      .filter(s => s.length > 1);
    return parts.length ? [...new Set(parts)] : [raw];
  }

  function primaryArtist(artistStr) {
    return splitArtists(artistStr)[0] || String(artistStr || '').trim();
  }

  function mapItunesSong(item) {
    if (!item || !item.trackId || !item.trackName) return null;
    return {
      id: 'sp-' + item.trackId,
      trackId: String(item.trackId),
      title: item.trackName,
      artist: item.artistName || 'Unknown Artist',
      artistId: item.artistId ? String(item.artistId) : '',
      album: item.collectionName || '',
      genre: item.primaryGenreName || 'Jessica Music Online',
      seconds: Math.max(30, Math.round((item.trackTimeMillis || 30000) / 1000)),
      artwork: upscaleArt(item.artworkUrl100 || item.artworkUrl60, 400),
      artworkLarge: upscaleArt(item.artworkUrl100 || item.artworkUrl60, 600),
      previewUrl: item.previewUrl || '',
      url: item.trackViewUrl || '',
      releaseYear: item.releaseDate ? String(item.releaseDate).slice(0, 4) : '',
      source: 'spotube'
    };
  }

  function buildDirectoryArtists(chartTracks, studioTracks) {
    const map = new Map();

    // Add Jessica Studio first as featured house artist
    map.set(normalizeText('Jessica Studio'), {
      name: 'Jessica Studio',
      key: normalizeText('Jessica Studio'),
      avatar: 'assets/jessica.webp',
      genre: 'Synthwave · Lo-fi · Chillhop',
      verified: true,
      featured: true,
      bestRank: 0,
      chartCount: studioTracks.length,
      bio: 'Phòng thu âm nhạc độc quyền của JessicaAI Store — tuyển tập giai điệu đêm Synthwave, Lo-fi & Chillhop.'
    });

    for (const track of chartTracks) {
      const names = splitArtists(track.artist);
      for (let i = 0; i < names.length; i++) {
        const name = names[i];
        const key = normalizeText(name);
        if (!key || key.length < 2) continue;
        const existing = map.get(key);
        if (!existing) {
          map.set(key, {
            name,
            key,
            avatar: upscaleArt(track.artwork, 400),
            genre: 'Top 100 Việt Nam',
            verified: track.rank <= 35,
            featured: track.rank <= 15,
            bestRank: track.rank,
            chartCount: 1,
            bio: ''
          });
        } else {
          existing.chartCount += 1;
          if (track.rank < existing.bestRank) {
            existing.bestRank = track.rank;
            if (i === 0 && track.artwork) existing.avatar = upscaleArt(track.artwork, 400);
          }
          if (track.rank <= 35) existing.verified = true;
        }
      }
    }

    return [...map.values()].sort((a, b) => {
      if (a.name === 'Jessica Studio') return -1;
      if (b.name === 'Jessica Studio') return 1;
      if (b.chartCount !== a.chartCount) return b.chartCount - a.chartCount;
      return a.bestRank - b.bestRank;
    });
  }

  async function fetchJson(url, timeoutMs = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function searchOnlineTracks(query, limit = 24) {
    const clean = String(query || '').trim();
    if (!clean) return [];
    const cacheKey = normalizeText(clean) + '|' + limit;
    if (trackSearchCache.has(cacheKey)) return trackSearchCache.get(cacheKey);

    try {
      const url = `${ITUNES_API}/search?term=${encodeURIComponent(clean)}&country=vn&media=music&entity=song&limit=${limit}`;
      const data = await fetchJson(url, 8000);
      const list = (data.results || []).map(mapItunesSong).filter(Boolean);
      trackSearchCache.set(cacheKey, list);
      return list;
    } catch {
      return [];
    }
  }

  async function searchOnlineArtists(query, limit = 8) {
    const clean = String(query || '').trim();
    if (!clean) return [];
    const cacheKey = normalizeText(clean) + '|' + limit;
    if (artistSearchCache.has(cacheKey)) return artistSearchCache.get(cacheKey);

    try {
      const songs = await searchOnlineTracks(clean, 25);
      const artists = new Map();
      for (const song of songs) {
        const name = primaryArtist(song.artist);
        const key = normalizeText(name);
        if (!key) continue;
        if (!artists.has(key)) {
          artists.set(key, {
            name,
            key,
            artistId: song.artistId || '',
            avatar: song.artwork,
            genre: song.genre || 'Nghệ sĩ',
            verified: true,
            online: true,
            songCount: 1
          });
        } else {
          artists.get(key).songCount += 1;
        }
      }
      const list = [...artists.values()].slice(0, limit);
      artistSearchCache.set(cacheKey, list);
      return list;
    } catch {
      return [];
    }
  }

  async function fetchArtistCatalog(artistName, artistId = '') {
    const key = normalizeText(artistName) + '|' + (artistId || '');
    if (artistCatalogCache.has(key)) return artistCatalogCache.get(key);

    try {
      let songs = [];
      if (artistId) {
        const lookupUrl = `${ITUNES_API}/lookup?id=${encodeURIComponent(artistId)}&country=vn&entity=song&limit=30`;
        const data = await fetchJson(lookupUrl, 8000);
        songs = (data.results || []).filter(r => r.wrapperType === 'track').map(mapItunesSong).filter(Boolean);
      }
      if (!songs.length) {
        const rawSongs = await searchOnlineTracks(artistName, 30);
        const target = normalizeText(artistName);
        songs = rawSongs.filter(song => normalizeText(song.artist).includes(target));
        if (!songs.length) songs = rawSongs.slice(0, 12);
      }

      // Deduplicate by normalized title
      const seen = new Set();
      const uniqueTracks = [];
      for (const s of songs) {
        const tKey = normalizeText(cleanTitle(s.title));
        if (!seen.has(tKey)) {
          seen.add(tKey);
          uniqueTracks.push(s);
        }
      }

      // Extract unique albums/singles
      const albumMap = new Map();
      for (const s of uniqueTracks) {
        if (!s.album) continue;
        const aKey = normalizeText(s.album);
        if (!albumMap.has(aKey)) {
          albumMap.set(aKey, {
            title: s.album,
            artwork: s.artwork,
            year: s.releaseYear,
            genre: s.genre,
            tracks: [s]
          });
        } else {
          albumMap.get(aKey).tracks.push(s);
        }
      }

      const result = {
        tracks: uniqueTracks,
        albums: [...albumMap.values()].slice(0, 8),
        avatar: uniqueTracks[0]?.artworkLarge || uniqueTracks[0]?.artwork || '',
        genre: uniqueTracks[0]?.genre || '',
        artistId: uniqueTracks[0]?.artistId || artistId
      };
      artistCatalogCache.set(key, result);
      return result;
    } catch {
      return { tracks: [], albums: [], avatar: '', genre: '', artistId };
    }
  }

  function extractVideoId(itemUrl) {
    if (!itemUrl) return '';
    const match = String(itemUrl).match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  async function findYouTubeMatches(title, artist) {
    const cleanT = cleanTitle(title);
    const primaryA = primaryArtist(artist);
    const q = `${cleanT} ${primaryA}`.trim();
    const key = normalizeText(q);
    if (!key) return [];
    if (ytMatchCache.has(key)) return ytMatchCache.get(key);

    if (window.JessicaMobileAudio?.isNative?.()) {
      try {
        const nativeMatches = await window.JessicaMobileAudio.searchYouTube(q);
        if (Array.isArray(nativeMatches) && nativeMatches.length) {
          ytMatchCache.set(key, nativeMatches);
          return nativeMatches;
        }
      } catch {}
    }

    try {
      let data = await fetchJson(`${PIPED_API}/search?q=${encodeURIComponent(q)}&filter=music_songs`, 7500);
      let items = Array.isArray(data?.items) ? data.items : [];
      if (!items.length) {
        data = await fetchJson(`${PIPED_API}/search?q=${encodeURIComponent(q)}&filter=videos`, 7500);
        items = Array.isArray(data?.items) ? data.items : [];
      }
      const matches = items
        .map(item => ({
          videoId: extractVideoId(item.url),
          title: item.title || title,
          channel: item.uploaderName || primaryA,
          duration: Number(item.duration) > 0 ? Number(item.duration) : 0,
          thumbnail: item.thumbnail || ''
        }))
        .filter(m => Boolean(m.videoId))
        .slice(0, 8);

      ytMatchCache.set(key, matches);
      return matches;
    } catch {
      return [];
    }
  }

  function tokenizeLyricText(value) {
    return normalizeText(value)
      .replace(/\bm[\-\s]?tp\b/g, 'mtp')
      .match(/[a-z0-9]+|[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g) || [];
  }

  function scoreLyricCandidate(item, cleanT, primaryA, rawArtist, targetDuration) {
    if (!item || (!item.syncedLyrics && !item.plainLyrics)) return -100;
    const qTitleToks = new Set(tokenizeLyricText(cleanT));
    const cTitleToks = new Set(tokenizeLyricText(item.trackName || ''));
    const qArtToks = new Set(tokenizeLyricText(primaryA));
    const allArtToks = new Set(tokenizeLyricText(rawArtist));
    const cArtToks = new Set(tokenizeLyricText(item.artistName || ''));
    if (!qTitleToks.size || !cTitleToks.size) return -100;

    let titleHits = 0;
    for (const t of cTitleToks) if (qTitleToks.has(t)) titleHits++;
    const cTitleCov = titleHits / cTitleToks.size;
    if (cTitleCov < 0.5) return -50;

    let qExplainedHits = 0;
    for (const t of qTitleToks) if (cTitleToks.has(t) || cArtToks.has(t)) qExplainedHits++;
    const qExplained = qExplainedHits / qTitleToks.size;

    let score = cTitleCov * 38 + qExplained * 32;
    if (normalizeText(item.trackName) === normalizeText(cleanT)) score += 14;

    // Strict artist verification (prevents matching completely different singers)
    if (qArtToks.size) {
      let artHits = 0;
      for (const t of qArtToks) if (cArtToks.has(t)) artHits++;
      let anyArtHits = 0;
      for (const t of allArtToks) if (cArtToks.has(t)) anyArtHits++;
      const artRatio = artHits / qArtToks.size;
      if (artRatio >= 0.5 || anyArtHits >= 1) score += artRatio >= 0.5 ? 36 : 18;
      else return -50;
    }

    // Duration verification (ensures studio lyrics match the playing audio length)
    const cDur = Number(item.duration) || 0;
    if (targetDuration > 20 && cDur > 20) {
      const diff = Math.abs(targetDuration - cDur);
      if (diff <= 3) score += 22;
      else if (diff <= 8) score += 14;
      else if (diff <= 18) score += 4;
      else if (diff <= 35) score -= 18;
      else score -= 45;
    }

    const syncedLines = (item.syncedLyrics || '').split('\n').filter(l => /\[\d+:\d{2}/.test(l)).length;
    if (syncedLines >= 6) score += 14;
    else if (syncedLines > 0) score += 4;
    return score;
  }

  async function fetchSyncedLyrics(title, artist, targetDuration = 0) {
    const cleanT = cleanTitle(title);
    const primaryA = primaryArtist(artist);
    const durBucket = targetDuration > 20 ? Math.round(targetDuration / 5) * 5 : 0;
    const key = normalizeText(cleanT + '|' + primaryA) + '|' + durBucket;
    if (!cleanT) return null;
    if (lyricsCache.has(key)) return lyricsCache.get(key);

    const pool = [];
    const seenIds = new Set();
    const collect = list => {
      if (!Array.isArray(list)) return;
      for (const item of list) {
        const uid = item?.id || (item?.trackName + '|' + item?.artistName + '|' + item?.duration);
        if (!item || seenIds.has(uid)) continue;
        seenIds.add(uid);
        pool.push(item);
      }
    };

    try {
      const queries = [
        `${LRCLIB_API}/search?track_name=${encodeURIComponent(cleanT)}&artist_name=${encodeURIComponent(primaryA)}`,
        `${LRCLIB_API}/search?q=${encodeURIComponent(cleanT + ' ' + primaryA)}`
      ];
      const results = await Promise.all(queries.map(u => fetchJson(u, 7000).catch(() => [])));
      results.forEach(collect);

      // Unaccented fallback if Vietnamese diacritics missed
      if (!pool.length) {
        const unacc = normalizeText(cleanT);
        if (unacc && unacc !== cleanT.toLowerCase()) {
          collect(await fetchJson(`${LRCLIB_API}/search?q=${encodeURIComponent(unacc + ' ' + normalizeText(primaryA))}`, 7000).catch(() => []));
        }
      }

      let bestItem = null;
      let bestScore = 52; // Minimum acceptance threshold
      for (const item of pool) {
        const s = scoreLyricCandidate(item, cleanT, primaryA, artist, targetDuration);
        if (s > bestScore) {
          bestScore = s;
          bestItem = item;
        }
      }

      const best = bestItem
        ? {
            lyrics: (bestItem.syncedLyrics && bestItem.syncedLyrics.trim()) ? bestItem.syncedLyrics : bestItem.plainLyrics,
            plainLyrics: bestItem.plainLyrics || '',
            synced: Boolean(bestItem.syncedLyrics && bestItem.syncedLyrics.trim()),
            duration: Number(bestItem.duration) || 0,
            source: 'LRCLIB'
          }
        : null;

      lyricsCache.set(key, best);
      return best;
    } catch {
      return null;
    }
  }

  window.SpotubeEngine = {
    upscaleArt,
    cleanTitle,
    splitArtists,
    primaryArtist,
    buildDirectoryArtists,
    searchOnlineTracks,
    searchOnlineArtists,
    fetchArtistCatalog,
    findYouTubeMatches,
    fetchSyncedLyrics
  };
})();
