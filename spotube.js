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
      genre: item.primaryGenreName || 'Spotube Online',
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

  async function fetchSyncedLyrics(title, artist) {
    const cleanT = cleanTitle(title);
    const primaryA = primaryArtist(artist);
    const key = normalizeText(cleanT + '|' + primaryA);
    if (!key) return null;
    if (lyricsCache.has(key)) return lyricsCache.get(key);

    const pickBest = list => {
      if (!Array.isArray(list) || !list.length) return null;
      const synced = list.find(item => item.syncedLyrics && item.syncedLyrics.trim());
      if (synced) return { lyrics: synced.syncedLyrics, synced: true, source: 'LRCLIB' };
      const plain = list.find(item => item.plainLyrics && item.plainLyrics.trim());
      if (plain) return { lyrics: plain.plainLyrics, synced: false, source: 'LRCLIB' };
      return null;
    };

    try {
      const url1 = `${LRCLIB_API}/search?track_name=${encodeURIComponent(cleanT)}&artist_name=${encodeURIComponent(primaryA)}`;
      let best = pickBest(await fetchJson(url1, 7000));
      if (!best) {
        const url2 = `${LRCLIB_API}/search?q=${encodeURIComponent(cleanT + ' ' + primaryA)}`;
        best = pickBest(await fetchJson(url2, 7000));
      }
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
