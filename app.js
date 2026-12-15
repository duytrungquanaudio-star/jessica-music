const icons = {
  sidebar: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  'chev-left': '<path d="m15 18-6-6 6-6"/>',
  'chev-right': '<path d="m9 18 6-6-6-6"/>',
  'play-circle': '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 6 3.5-6 3.5z" fill="currentColor" stroke="none"/>',
  playlist: '<path d="M4 6h16M4 12h12M4 18h8m6-3v6m-3-3h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  stats: '<path d="M5 19v-6m7 6V5m7 14v-9"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
  infinity: '<path d="M18.2 9a3.5 3.5 0 0 1 0 6c-2.6 0-4.4-6-7.4-6a3.5 3.5 0 1 0 0 6c3 0 4.8-6 7.4-6Z"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="8" r="1" fill="currentColor"/><circle cx="15.5" cy="10" r="1" fill="currentColor"/><path d="M15 16a2 2 0 1 1 0-4h4"/>',
  crown: '<path d="m3 16-1-11 6.5 4.5L12 2l4 7.5L22 5l-3 12M4 21l15-2"/>',
  chart: '<path d="M5 19v-5m7 5V5m7 14V9"/>',
  artist: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  verified: '<path d="M20 6 9 17l-5-5" stroke-width="2.5"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  library: '<path d="M4 4v16M9 4v16m5-15 5 14"/>',
  lyrics: '<path d="M4 4h16v13H9l-5 4zm4 5h8m-8 4h6"/>',
  files: '<path d="M3 7V5h6l2 2h10v12H3zM12 10v6m-3-3h6"/>',
  source: '<circle cx="12" cy="12" r="2.2"/><path d="M8.5 8.5a5 5 0 0 0 0 7m7-7a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13m13-13a9.2 9.2 0 0 1 0 13"/>',
  sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
  download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 11v5m4-5v5"/>',
  heart: '<path d="M20.8 8.6c0 4.3-8.8 9.7-8.8 9.7S3.2 13 3.2 8.6a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2Z"/>',
  heartfill: '<path fill="currentColor" d="M20.8 8.6c0 4.3-8.8 9.7-8.8 9.7S3.2 13 3.2 8.6a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2Z"/>',
  note: '<path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
  external: '<path d="M13 4h7v7m0-7-9 9m7 0v7H4V6h7"/>',
  queue: '<path d="M4 6h16M4 11h16M4 16h10m3-1 4 2.5-4 2.5z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  minimize: '<path d="M5 12h14"/>',
  maximize: '<path d="M8 4H4v4m12-4h4v4m-4 12h4v-4M8 20H4v-4"/>',
  play: '<path d="m8 5 12 7-12 7Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="3.4"/>',
  previous: '<path d="M6 5v14m13-14L8 12l11 7Z" fill="currentColor"/>',
  next: '<path d="M18 5v14M5 5l11 7-11 7Z" fill="currentColor"/>',
  shuffle: '<path d="M3 6h3c4 0 6 12 10 12h5m-4-4 4 4-4 4m0-20 4 4-4 4M3 18h3c1.5 0 2.7-1.7 3.8-3.8m4.3-5.3C15 7.2 16 6 17 6h4"/>',
  repeat: '<path d="M4 11V8a2 2 0 0 1 2-2h14l-3-3m3 3-3 3m3 4v3a2 2 0 0 1-2 2H4l3 3m-3-3 3-3"/>',
  volume: '<path d="M4 9h4l5-4v14l-5-4H4zm12 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  muted: '<path d="M4 9h4l5-4v14l-5-4H4zm12 1 5 5m0-5-5 5"/>'
};

const THEMES = [
  {id: 'neon', label: 'Neon'},
  {id: 'aurora', label: 'Aurora'},
  {id: 'spotube', label: 'Spotube'},
  {id: 'sakura', label: 'Sakura'}
];

const EQ_FREQS = [
  {freq: 60, label: '60Hz', type: 'lowshelf'},
  {freq: 230, label: '230Hz', type: 'peaking'},
  {freq: 910, label: '910Hz', type: 'peaking'},
  {freq: 3600, label: '3.6kHz', type: 'peaking'},
  {freq: 14000, label: '14kHz', type: 'highshelf'}
];

const EQ_PRESETS = {
  flat: {name: 'Chuẩn', gains: [0, 0, 0, 0, 0]},
  bass: {name: 'Bass Boost', gains: [6, 4, 0, 1, 2]},
  vocal: {name: 'Vocal Rõ', gains: [-2, 1, 5, 4, 1]},
  synth: {name: 'Synthwave', gains: [4, 2, -1, 3, 5]},
  lofi: {name: 'Lo-fi Chill', gains: [3, 2, -1, -3, -5]},
  night: {name: 'Late Night', gains: [4, 1, -2, 2, 4]}
};

const tracks = [
  {id: 'neon', title: 'Neon After Hours', artist: 'Jessica Studio', genre: 'Synthwave', seconds: 40, pos: '100% 0%', source: 'studio'},
  {id: 'sunset', title: 'Golden Hour', artist: 'Jessica Studio', genre: 'Chillhop', seconds: 40, pos: '50% 0%', source: 'studio'},
  {id: 'rain', title: 'Mưa trên Tokyo', artist: 'Jessica Studio', genre: 'Lo-fi', seconds: 40, pos: '0% 0%', source: 'studio'},
  {id: 'forest', title: 'Một sáng thật chậm', artist: 'Jessica Studio', genre: 'Ambient', seconds: 40, pos: '0% 100%', source: 'studio'},
  {id: 'vinyl', title: 'Đĩa than & cà phê', artist: 'Jessica Studio', genre: 'Jazzhop', seconds: 40, pos: '50% 100%', source: 'studio'},
  {id: 'moon', title: 'Qua nửa đêm', artist: 'Jessica Studio', genre: 'Downtempo', seconds: 40, pos: '100% 100%', source: 'studio'}
];

const collections = [
  {id: 'night', title: 'Tokyo về đêm', note: 'Jessica Studio · Synthwave', tracks: ['neon', 'moon', 'rain']},
  {id: 'gold', title: 'Giờ vàng', note: 'Jessica Studio · Chillhop', tracks: ['sunset', 'vinyl', 'neon']},
  {id: 'focus', title: 'Tập trung cùng Jessica', note: 'Jessica Studio · Lo-fi', tracks: ['rain', 'forest', 'sunset']},
  {id: 'slow', title: 'Sáng chậm', note: 'Jessica Studio · Ambient', tracks: ['forest', 'sunset', 'vinyl']}
];

const $ = selector => document.querySelector(selector);
const audio = $('#audio');
const search = $('#search-input');
const dialog = $('#playlist-dialog');
const chartDialog = $('#chart-dialog');
const eqDialog = $('#eq-dialog');
const timerDialog = $('#timer-dialog');
const mobileDialog = $('#mobile-dialog');
const mediaForm = $('#media-form');
const Spotube = window.SpotubeEngine;

const chartTracks = appleChart.tracks.map((track, index) => ({
  ...track,
  id: 'apple-' + track.id,
  key: 'apple-' + track.id,
  rank: index + 1,
  genre: 'Top 100 VN',
  seconds: 0,
  artwork: Spotube.upscaleArt(track.artwork, 300),
  artworkLarge: Spotube.upscaleArt(track.artwork, 600),
  source: 'chart'
}));
const chartDate = new Intl.DateTimeFormat('vi-VN', {timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short'}).format(new Date(appleChart.updated));
const storageKey = 'jessica-music-v1';

let saved = {};
try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch {}

const soraTracks = (window.SORA_CATALOG?.tracks || []).map((track, index) => ({
  ...track,
  key: track.id,
  rank: 101 + index,
  genre: track.section || 'JessicaAI Mixes',
  seconds: 0,
  source: 'sora'
}));

const discoverTracks = (window.DISCOVER_CATALOG?.tracks || []).map((track, index) => ({
  ...track,
  key: track.id,
  rank: 201 + index,
  genre: track.genre || 'Khám phá mới',
  source: 'discover'
}));

const artistPackTracks = (window.ARTISTS_CATALOG?.tracks || []).map((track, index) => ({
  ...track,
  key: track.id,
  rank: 301 + index,
  genre: track.genre || 'Nghệ sĩ nổi bật',
  source: 'artist-pack'
}));

const trackById = new Map(tracks.map(track => [track.id, track]));
const trackRegistry = new Map();
tracks.forEach(t => trackRegistry.set(t.id, t));
chartTracks.forEach(t => trackRegistry.set(t.id, t));
soraTracks.forEach(t => trackRegistry.set(t.id, t));
discoverTracks.forEach(t => trackRegistry.set(t.id, t));
artistPackTracks.forEach(t => trackRegistry.set(t.id, t));
if (saved.onlineCache && typeof saved.onlineCache === 'object') {
  Object.values(saved.onlineCache).forEach(t => {
    if (t && t.id && !trackRegistry.has(t.id)) trackRegistry.set(t.id, t);
  });
}

const directoryArtists = Spotube.buildDirectoryArtists([...chartTracks, ...soraTracks, ...discoverTracks, ...artistPackTracks], tracks);
const artistDirectoryByKey = new Map(directoryArtists.map(a => [a.key, a]));

let discoverOffset = 0;
function getHomeFeaturedArtists(limit = 16) {
  const starOrder = [
    'jessica studio', 'pc', 'son tung m-tp', 'den', 'vu.', 'hoa minzy', 'duong domic', 'rhyder',
    'grey d', 'hieuthuhai', 'soobin', 'rpt mck', 'quoc thien', 'quan a.p', 'binz', 'hoang dung',
    'ha anh tuan', 'my tam', 'phan manh quynh', 'chillies', 'rose', 'captain boy', 'mono', 'jennie',
    'bui anh tuan', 'duc phuc', 'erik', 'van mai huong', 'bich phuong', 'amee', 'tang duy tan',
    'quang hung masterd', 'dangrangto', 'truc nhan', 'osad', 'taylor swift', 'billie eilish', 'charlie puth'
  ];
  const picked = [];
  const used = new Set();
  for (const k of starOrder) {
    const found = artistDirectoryByKey.get(k);
    if (found && !used.has(found.key)) {
      used.add(found.key);
      picked.push(found);
      if (picked.length >= limit) return picked;
    }
  }
  for (const a of directoryArtists) {
    if (!used.has(a.key)) {
      used.add(a.key);
      picked.push(a);
      if (picked.length >= limit) break;
    }
  }
  return picked;
}

const localMedia = new Map();
const mediaDatabase = new Promise((resolve, reject) => {
  const request = indexedDB.open('jessica-music-media', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('tracks', {keyPath: 'id'});
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

const allIds = tracks.map(track => track.id);
const liked = new Set(saved.liked || []);
const followedArtists = new Set(saved.followedArtists || ['Jessica Studio']);
const playlists = Array.isArray(saved.playlists) ? saved.playlists : [];
let recent = (saved.recent || []).filter(id => trackRegistry.has(id));
let current = trackRegistry.get(saved.current) || chartTracks[0] || tracks[0];
let queue = chartTracks.slice(0, 20).map(t => t.id);
let queueContext = [...queue];
let queueIndex = queue.indexOf(current.id);
if (queueIndex === -1) {
  queue = [current.id, ...queue];
  queueContext = [...queue];
  queueIndex = 0;
}

let view = 'home';
let homeGenre = 'all';
let companionGreetIndex = 0;
let historyStack = ['home'];
let historyPos = 0;
let homeOffset = 0;
let chartFilter = 'all';
let chartQuery = '';
let artistSearchQuery = '';
let artistDirectoryOnline = [];
let onlineSearchState = {query: '', loading: false, tracks: [], artists: []};
let activeArtistState = {name: '', artistId: '', loading: false, tracks: [], albums: [], avatar: '', genre: ''};
let searchDebounce;
let artistSearchDebounce;

let shuffled = false;
let repeat = false;
let autoAdvance = saved.autoAdvance !== false;
let currentTheme = THEMES.some(t => t.id === saved.theme) ? saved.theme : 'neon';
let eqPreset = EQ_PRESETS[saved.eqPreset] ? saved.eqPreset : 'flat';
let eqGains = Array.isArray(saved.eqGains) && saved.eqGains.length === 5 ? saved.eqGains.map(Number) : [...EQ_PRESETS[eqPreset].gains];
let playbackRate = Number.isFinite(saved.playbackRate) ? saved.playbackRate : 1;

let queueOpen = false;
let toastTimer;
let dialogMode;
let selectedTrack;
let activeSourceTrackId;
let localAudioUrl;
let lyricsTrackId;
let lyricMode = 'synced'; // 'synced' | 'plain'
let lyricLines = [];
let lyricPlainText = '';
let lyricIndex = -1;
let lyricFollowAfter = 0;
let lyricSourceLabel = '';
let deferredInstallPrompt = null;
let pwaInstallTracked = false;

function trackMusicPing(payload) {
  if (!location.hostname || location.hostname === '127.0.0.1' || location.hostname === 'localhost') return;
  try {
    const body = JSON.stringify({
      referrer: document.referrer || '',
      ...payload
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('https://jessicaai.store/api/music-ping', new Blob([body], { type: 'application/json' }));
    } else {
      fetch('https://jessicaai.store/api/music-ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true
      }).catch(() => {});
    }
  } catch {}
}

// Spotube MP3 Server + Dual Engine
let activeEngine = 'audio';
let activeSourceMode = 'studio';
let activeVideoId = '';
let spotubeServerBase = '';
const serverCachedMp3 = new Set();
let ytAPI = null;
let ytEngine = null;
let ytPlaying = false;
let ytCurrentTime = 0;
let ytDuration = 0;
let ytPollTimer = null;
let loadSequence = 0;
let audioFallbackTriedForSeq = -1;
const unavailableVideos = new Set(chartTracks.filter(track => track.youtubeEmbedUnavailable).map(track => track.videoId));

// Web Audio API (EQ + Visualizer)
let audioCtx = null;
let analyser = null;
let eqFilters = [];
let freqData = null;
let visualizerRAF = null;

// Sleep Timer & Batch Cache
let sleepTimerMode = null;
let sleepEndTime = 0;
let sleepInterval = null;
let batchCache = { active: false, cancelled: false, total: 0, done: 0, failed: 0, currentTitle: '' };

const svg = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || '') + '</svg>';
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[char]);
const normalize = value => String(value ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const attr = (key, value) => ' ' + key + '="' + escapeHTML(value) + '"';
const button = (action, icon, label, id, extra = '') => '<button type="button" class="icon-button ' + extra + '" data-action="' + action + '"' + (id ? attr('data-id', id) : '') + attr('aria-label', label) + ' title="' + escapeHTML(label) + '">' + svg(icon) + '</button>';
const cover = (track, cls = '') => track.artwork
  ? '<img class="cover file-cover ' + cls + '" src="' + escapeHTML(track.artwork) + '" alt="" decoding="async">'
  : '<span class="cover ' + cls + '" aria-hidden="true" style="--pos:' + (track.pos || '0% 0%') + '"></span>';
const artistButton = (artistName, artistId = '') => '<button type="button" class="artist-link" data-action="open-artist" data-id="' + escapeHTML(Spotube.primaryArtist(artistName)) + '"' + (artistId ? attr('data-artist-id', artistId) : '') + '>' + escapeHTML(artistName) + '</button>';
const meta = (track, cls = 'queue-meta', clickableArtist = false) => '<span class="' + cls + '"><strong>' + escapeHTML(track.title) + '</strong><small>' + (clickableArtist ? artistButton(track.artist, track.artistId) : escapeHTML(track.artist)) + '</small></span>';
const time = sec => {
  const safe = Number.isFinite(sec) && sec > 0 ? sec : 0;
  return String(Math.floor(safe / 60)).padStart(2, '0') + ':' + String(Math.floor(safe % 60)).padStart(2, '0');
};
const eqBars = '<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>';

function sanitizeTrackId(raw) {
  return String(raw || 'track').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80);
}

function registerTrack(track) {
  if (!track || !track.id) return null;
  const existing = trackRegistry.get(track.id);
  const merged = existing ? {...existing, ...track} : track;
  trackRegistry.set(merged.id, merged);
  return merged;
}

function getTrack(id) {
  const base = trackRegistry.get(id);
  if (!base) return null;
  const local = localMedia.get(id);
  if (local?.audio) return {...base, seconds: local.seconds || base.seconds, genre: 'Local Track'};
  return base;
}

const getTracks = ids => ids.map(getTrack).filter(Boolean);
const collection = id => collections.find(item => item.id === id) || playlists.find(item => item.id === id);

const MobileAudio = window.JessicaMobileAudio || null;
const isNativeMobileApp = Boolean(MobileAudio?.isNative?.());
const CloudAudio = window.JESSICA_CLOUD_AUDIO || null;
const cloudByMeta = new Map();
if (CloudAudio?.files) {
  const indexTrackCloud = t => {
    const file = CloudAudio.files[t.id];
    if (!file) return;
    const tk = normalize(Spotube.cleanTitle(t.title));
    if (!tk) return;
    const parts = Spotube.splitArtists(t.artist || '');
    for (const p of (parts.length ? parts : [t.artist || ''])) {
      const ak = normalize(p);
      if (ak && !cloudByMeta.has(tk + '|' + ak)) cloudByMeta.set(tk + '|' + ak, file);
    }
  };
  chartTracks.forEach(indexTrackCloud);
  soraTracks.forEach(indexTrackCloud);
  discoverTracks.forEach(indexTrackCloud);
  artistPackTracks.forEach(indexTrackCloud);
}

function getCloudAudioUrl(id) {
  let file = CloudAudio?.files?.[id];
  if (!file && CloudAudio?.files) {
    const tr = typeof id === 'object' ? id : getTrack(id);
    if (tr?.title) {
      const tk = normalize(Spotube.cleanTitle(tr.title));
      const parts = Spotube.splitArtists(tr.artist || '');
      for (const p of (parts.length ? parts : [tr.artist || ''])) {
        const hit = cloudByMeta.get(tk + '|' + normalize(p));
        if (hit) { file = hit; break; }
      }
    }
  }
  if (!file) return '';
  if (/^https?:\/\//i.test(file)) return file;
  const m = /^([a-z0-9_-]+)\/(.+)$/i.exec(file);
  if (m && CloudAudio?.packs?.[m[1]]) return CloudAudio.packs[m[1]] + encodeURIComponent(m[2]);
  return CloudAudio.baseUrl + encodeURIComponent(file);
}

function isTrackReadyOffline(id) {
  return trackById.has(id)
    || Boolean(localMedia.get(id)?.audio)
    || serverCachedMp3.has(sanitizeTrackId(id))
    || Boolean(MobileAudio?.hasOfflineTrack?.(id));
}

/* =========================================================
   Spotube Local Audio Server Detection & Prefetch
   ========================================================= */

async function probeServerBase(base) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1600);
    const res = await fetch(base + '/api/health', { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data && data.ok);
  } catch {
    return false;
  }
}

async function detectSpotubeServer() {
  if (isNativeMobileApp) {
    document.body.classList.add('is-native-app');
    try {
      const ids = await MobileAudio.loadOfflineIndex();
      serverCachedMp3.clear();
      ids.forEach(id => serverCachedMp3.add(id));
    } catch {}
    updateEngineStatusPill();
    return 'native-mobile';
  }
  const candidates = [];
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    candidates.push(location.origin);
  }
  if (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    if (!candidates.includes('http://127.0.0.1:3456')) candidates.push('http://127.0.0.1:3456');
  }
  for (const base of candidates) {
    if (await probeServerBase(base)) {
      spotubeServerBase = base;
      updateEngineStatusPill();
      refreshServerCachedList();
      return base;
    }
  }
  updateEngineStatusPill();
  return '';
}

async function refreshServerCachedList() {
  if (isNativeMobileApp) {
    try {
      const ids = await MobileAudio.loadOfflineIndex();
      serverCachedMp3.clear();
      ids.forEach(id => serverCachedMp3.add(id));
      updateEngineStatusPill();
      if (view === 'downloads' || view === 'stats' || view === 'chart' || view === 'now' || view === 'home') {
        renderContent();
      }
    } catch {}
    return;
  }
  if (!spotubeServerBase) return;
  try {
    const res = await fetch(spotubeServerBase + '/api/cached');
    if (!res.ok) return;
    const data = await res.json();
    serverCachedMp3.clear();
    (data.ids || []).forEach(id => serverCachedMp3.add(id));
    updateEngineStatusPill();
    if (view === 'downloads' || view === 'stats' || view === 'chart' || view === 'now' || view === 'home') {
      renderContent();
    }
  } catch {}
}

function buildServerAudioUrl(track, videoIdOverride = '') {
  const vid = videoIdOverride || (track.videoId && !unavailableVideos.has(track.videoId) ? track.videoId : '');
  const query = `${Spotube.cleanTitle(track.title)} ${Spotube.primaryArtist(track.artist)}`.trim();
  const params = new URLSearchParams({ id: track.id, q: query });
  if (vid) params.set('v', vid);
  return `${spotubeServerBase}/api/audio?${params.toString()}`;
}

function buildServerDownloadUrl(track) {
  const vid = track.videoId && !unavailableVideos.has(track.videoId) ? track.videoId : '';
  const query = `${Spotube.cleanTitle(track.title)} ${Spotube.primaryArtist(track.artist)}`.trim();
  const params = new URLSearchParams({ id: track.id, q: query, title: `${track.title} - ${Spotube.primaryArtist(track.artist)}` });
  if (vid) params.set('v', vid);
  return `${spotubeServerBase}/api/download?${params.toString()}`;
}

function buildServerPrefetchUrl(track, wait = false) {
  const vid = track.videoId && !unavailableVideos.has(track.videoId) ? track.videoId : '';
  const query = `${Spotube.cleanTitle(track.title)} ${Spotube.primaryArtist(track.artist)}`.trim();
  const params = new URLSearchParams({ id: track.id, q: query });
  if (vid) params.set('v', vid);
  if (wait) params.set('wait', '1');
  return `${spotubeServerBase}/api/prefetch?${params.toString()}`;
}

function updateEngineStatusPill() {
  const pill = $('#server-pill');
  const txt = $('#engine-status-text');
  if (!pill || !txt) return;
  if (isNativeMobileApp) {
    pill.classList.remove('offline');
    const nextId = queue[queueIndex + 1];
    if (nextId && (isTrackReadyOffline(nextId) || MobileAudio?.hasCachedStream?.(nextId))) {
      txt.textContent = 'Next Ready · 0ms';
    } else {
      txt.textContent = '5G Standalone';
    }
    return;
  }
  if (!spotubeServerBase) {
    if (location.protocol === 'https:' && CloudAudio) {
      pill.classList.remove('offline');
      txt.textContent = 'Direct Audio · No Ads';
    } else if (location.protocol === 'https:') {
      pill.classList.remove('offline');
      txt.textContent = 'Cloud Audio';
    } else {
      pill.classList.add('offline');
      txt.textContent = 'Web Audio';
    }
    return;
  }
  pill.classList.remove('offline');
  const nextId = queue[queueIndex + 1];
  if (nextId && isTrackReadyOffline(nextId)) {
    txt.textContent = 'Next Ready · 0ms';
  } else {
    txt.textContent = 'Instant Engine';
  }
}

function autoPrefetchUpcoming() {
  if (isNativeMobileApp) {
    const upcoming = queue.slice(queueIndex + 1, queueIndex + 3)
      .map(getTrack)
      .filter(t => t && !isTrackReadyOffline(t.id) && !MobileAudio?.hasCachedStream?.(t.id));
    upcoming.forEach(t => {
      MobileAudio.prefetchTrack(t).then(res => {
        if (res?.url) {
          updateEngineStatusPill();
          if (view === 'now') renderNowStageNextPill();
        }
      }).catch(() => {});
    });
    return;
  }
  if (!spotubeServerBase) return;
  const upcoming = queue.slice(queueIndex + 1, queueIndex + 3)
    .map(getTrack)
    .filter(t => t && !isTrackReadyOffline(t.id));
  upcoming.forEach(t => {
    fetch(buildServerPrefetchUrl(t, true))
      .then(r => r.json())
      .then(data => {
        if (data?.ok) {
          serverCachedMp3.add(sanitizeTrackId(t.id));
          updateEngineStatusPill();
          if (view === 'now') renderNowStageNextPill();
        }
      })
      .catch(() => {});
  });
}

function renderBatchCacheBanner() {
  let banner = $('#batch-cache-banner');
  if (!batchCache.active) {
    if (banner) banner.remove();
    return;
  }
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'batch-cache-banner';
    banner.className = 'batch-cache-banner';
    banner.setAttribute('role', 'status');
    document.body.append(banner);
  }
  const pct = batchCache.total > 0 ? Math.round((batchCache.done / batchCache.total) * 100) : 0;
  banner.innerHTML = '<div class="batch-cache-head">'
    + '<span class="spinner"></span>'
    + '<div class="batch-cache-text"><strong>Đang tải nhạc offline (' + batchCache.done + '/' + batchCache.total + ')</strong>'
    + '<small>' + escapeHTML(batchCache.currentTitle || 'Đang xử lý…') + '</small></div>'
    + '<button type="button" class="outline danger-btn batch-stop-btn" data-action="stop-batch-cache">Dừng</button>'
    + '</div>'
    + '<div class="batch-cache-bar"><span style="width:' + pct + '%"></span></div>';
}

async function startBatchCache(trackList, label = 'danh sách') {
  if (!isNativeMobileApp && !spotubeServerBase) await serverCheckPromise;
  if (!isNativeMobileApp && !spotubeServerBase) {
    toast('Hãy mở bằng JessicaMusic.exe hoặc App điện thoại để tải nhạc offline.');
    return;
  }
  if (batchCache.active) {
    toast('Đang có tiến trình tải nhạc chạy ngầm.');
    return;
  }
  const targets = trackList.filter(t => t && !isTrackReadyOffline(t.id));
  if (!targets.length) {
    toast('Toàn bộ bài hát trong ' + label + ' đã được lưu sẵn trên máy!');
    return;
  }

  batchCache = { active: true, cancelled: false, total: targets.length, done: 0, failed: 0, currentTitle: targets[0].title };
  renderBatchCacheBanner();
  toast(`Bắt đầu tải ${targets.length} bài trong ${label} về máy…`);
  trackMusicPing({ event_type: 'music_download', target: 'track_offline', item: `${label} (${targets.length} bài)` });

  let cursor = 0;
  const worker = async () => {
    while (!batchCache.cancelled && cursor < targets.length) {
      const idx = cursor++;
      const t = targets[idx];
      batchCache.currentTitle = `${t.title} · ${t.artist}`;
      renderBatchCacheBanner();
      try {
        if (isNativeMobileApp) {
          const result = await MobileAudio.downloadTrackOffline(t);
          if (result?.ok) {
            serverCachedMp3.add(sanitizeTrackId(t.id));
            const row = document.querySelector(`[data-track="${CSS.escape(t.id)}"] .source-pill`);
            if (row) { row.className = 'source-pill mp3'; row.textContent = 'Offline'; }
          } else batchCache.failed += 1;
        } else {
          const res = await fetch(buildServerPrefetchUrl(t, true));
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.ok) {
            serverCachedMp3.add(sanitizeTrackId(t.id));
            const row = document.querySelector(`[data-track="${CSS.escape(t.id)}"] .source-pill`);
            if (row) { row.className = 'source-pill mp3'; row.textContent = 'Offline'; }
          } else batchCache.failed += 1;
        }
      } catch {
        batchCache.failed += 1;
      }
      batchCache.done += 1;
      renderBatchCacheBanner();
    }
  };

  await Promise.all([worker(), worker()]);
  const wasCancelled = batchCache.cancelled;
  const okCount = batchCache.done - batchCache.failed;
  batchCache.active = false;
  renderBatchCacheBanner();
  refreshServerCachedList();
  toast(wasCancelled ? `Đã dừng tải offline (đã lưu ${okCount} bài).` : `Hoàn tất! Đã lưu offline ${okCount}/${targets.length} bài.`);
}

const serverCheckPromise = detectSpotubeServer();

/* =========================================================
   Theme, Storage & Notifications
   ========================================================= */

function applyTheme(themeId) {
  if (window.JessicaThemeStudio) {
    window.JessicaThemeStudio.applyTheme(themeId, true);
    return;
  }
  currentTheme = THEMES.some(t => t.id === themeId) ? themeId : 'neon';
  if (currentTheme === 'neon') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', currentTheme);
  const metaObj = THEMES.find(t => t.id === currentTheme);
  const label = $('#theme-label');
  if (label && metaObj) label.textContent = metaObj.label;
}

function save() {
  try {
    const keepIds = new Set([...liked, ...recent, current.id, ...playlists.flatMap(p => p.tracks)]);
    const onlineCache = {};
    keepIds.forEach(id => {
      if (String(id).startsWith('sp-')) {
        const t = trackRegistry.get(id);
        if (t) onlineCache[id] = t;
      }
    });
    localStorage.setItem(storageKey, JSON.stringify({
      liked: [...liked],
      followedArtists: [...followedArtists],
      playlists,
      recent,
      current: current.id,
      volume: audio.volume,
      autoAdvance,
      theme: currentTheme,
      eqPreset,
      eqGains,
      playbackRate,
      onlineCache
    }));
  } catch {}
}

function toast(message) {
  const node = $('#toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('show'), 2800);
}

function likeButton(id) {
  const active = liked.has(id);
  return button('like', active ? 'heartfill' : 'heart', active ? 'Bỏ yêu thích' : 'Yêu thích', id, active ? 'liked' : '')
    .replace(' data-action=', ' aria-pressed="' + active + '" data-action=');
}

function getLocalAudioIds() {
  return [...localMedia.entries()].filter(([, e]) => Boolean(e?.audio)).map(([id]) => id);
}

/* =========================================================
   Unified Audio Playback Engine (Spotube MP3 + Fallbacks)
   ========================================================= */

function isPlaying() { return activeEngine === 'youtube' ? ytPlaying : !audio.paused; }
function getCurrentTime() { return activeEngine === 'youtube' ? ytCurrentTime : (Number.isFinite(audio.currentTime) ? audio.currentTime : 0); }
function getDuration() { return activeEngine === 'youtube' ? (ytDuration > 0 ? ytDuration : (current.seconds || 0)) : (Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (current.seconds || 0)); }

function getYouTubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytAPI) {
    ytAPI = new Promise(resolve => {
      const script = document.createElement('script');
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () => resolve(null);
      document.head.append(script);
    });
  }
  return ytAPI;
}

function stopYouTubeEngine(clearIframe = false) {
  clearInterval(ytPollTimer);
  ytPollTimer = null;
  ytPlaying = false;
  ytCurrentTime = 0;
  ytDuration = 0;
  if (clearIframe && ytEngine) {
    try { ytEngine.destroy(); } catch {}
    ytEngine = null;
    $('#yt-engine-host').replaceChildren();
    $('#chart-player').replaceChildren();
  } else if (ytEngine) {
    try { ytEngine.pauseVideo(); } catch {}
  }
}

function startYouTubePolling() {
  clearInterval(ytPollTimer);
  ytPollTimer = setInterval(() => {
    if (activeEngine !== 'youtube' || !ytEngine) return;
    try {
      const t = ytEngine.getCurrentTime?.();
      const d = ytEngine.getDuration?.();
      if (Number.isFinite(t)) ytCurrentTime = t;
      if (Number.isFinite(d) && d > 0) ytDuration = d;
      syncTime();
    } catch {}
  }, 250);
}

function mountYouTubeIframeIn(containerEl) {
  const iframe = ytEngine?.getIframe?.();
  if (iframe && containerEl && iframe.parentElement !== containerEl) containerEl.replaceChildren(iframe);
}

async function playYouTubeVideo(videoId, track, seq) {
  activeEngine = 'youtube';
  activeSourceMode = 'youtube';
  activeVideoId = videoId;
  audio.pause();
  ytCurrentTime = 0;
  ytDuration = track.seconds || 0;
  syncTransport();

  const YT = await getYouTubeAPI();
  if (seq !== loadSequence) return;
  if (!YT) { fallbackFromYouTube(track, seq); return; }

  const host = chartDialog.open ? $('#chart-player') : $('#yt-engine-host');
  if (ytEngine && ytEngine.loadVideoById) {
    try {
      mountYouTubeIframeIn(host);
      ytEngine.loadVideoById(videoId);
      ytEngine.setVolume(audio.muted ? 0 : Math.round(audio.volume * 100));
      startYouTubePolling();
      return;
    } catch { stopYouTubeEngine(true); }
  }

  const slot = document.createElement('div');
  host.replaceChildren(slot);
  ytEngine = new YT.Player(slot, {
    height: '220',
    width: '100%',
    videoId,
    playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1, origin: location.protocol.startsWith('http') ? location.origin : undefined },
    events: {
      onReady: event => {
        if (seq !== loadSequence) return;
        const iframe = event.target.getIframe();
        iframe.classList.add('music-video');
        event.target.setVolume(audio.muted ? 0 : Math.round(audio.volume * 100));
        event.target.playVideo();
        startYouTubePolling();
      },
      onStateChange: event => {
        if (event.target !== ytEngine) return;
        if (event.data === YT.PlayerState.PLAYING) {
          ytPlaying = true;
          const d = event.target.getDuration?.();
          if (Number.isFinite(d) && d > 0) ytDuration = d;
          syncTransport();
          startYouTubePolling();
          recordRecent(current.id);
        } else if (event.data === YT.PlayerState.PAUSED) {
          ytPlaying = false;
          syncTransport();
        } else if (event.data === YT.PlayerState.ENDED) {
          ytPlaying = false;
          syncTransport();
          handleTrackEnded();
        }
      },
      onError: () => {
        if (seq !== loadSequence) return;
        unavailableVideos.add(videoId);
        fallbackFromYouTube(current, seq);
      }
    }
  });
}

async function playItunesPreviewFallback(track, seq) {
  let previewUrl = track.previewUrl;
  if (!previewUrl) {
    const found = await Spotube.searchOnlineTracks(`${Spotube.cleanTitle(track.title)} ${Spotube.primaryArtist(track.artist)}`, 5);
    if (seq !== loadSequence) return false;
    previewUrl = found[0]?.previewUrl || '';
    if (previewUrl) registerTrack({...track, previewUrl});
  }
  if (previewUrl) {
    playNativeAudio(previewUrl, 'preview', true);
    return true;
  }
  return false;
}

async function fallbackFromYouTube(track, seq) {
  if (await playItunesPreviewFallback(track, seq)) {
    toast('Đang phát luồng Audio trực tiếp');
    return;
  }
  if (track.url) openSourcesDialog(track.id, 'apple');
  else toast('Không tìm thấy nguồn phát khả dụng.');
}

function playNativeAudio(srcUrl, mode, autoplay) {
  stopYouTubeEngine(false);
  activeEngine = 'audio';
  activeSourceMode = mode;
  activeVideoId = '';

  const isSameOriginHttp = !isNativeMobileApp && location.protocol.startsWith('http') && (!/^https?:/i.test(srcUrl) || srcUrl.startsWith(location.origin));
  if (isSameOriginHttp) audio.crossOrigin = 'anonymous';
  else audio.removeAttribute('crossorigin');
  audio.src = srcUrl;
  audio.playbackRate = playbackRate;
  if (autoplay) playAudioElement();
  else { syncTransport(); syncTime(); }
}

function playAudioElement() {
  if (audio.crossOrigin === 'anonymous' && location.protocol.startsWith('http')) initAudioGraph();
  if (audioCtx?.state === 'suspended') audioCtx.resume().catch(() => {});
  audio.playbackRate = playbackRate;
  audio.play().then(() => {
    document.body.classList.remove('is-loading');
    recordRecent(current.id);
    syncTransport();
    autoPrefetchUpcoming();
    if (activeSourceMode === 'mp3' && !isNativeMobileApp) {
      serverCachedMp3.add(sanitizeTrackId(current.id));
      updateEngineStatusPill();
    } else if (isNativeMobileApp) {
      updateEngineStatusPill();
    }
  }).catch(error => {
    document.body.classList.remove('is-loading');
    if (error.name === 'AbortError') return;
    if (isNativeMobileApp && activeSourceMode === 'mp3' && audioFallbackTriedForSeq !== loadSequence) {
      audioFallbackTriedForSeq = loadSequence;
      const failedTrack = current;
      const seqNow = loadSequence;
      MobileAudio.resolveStreamUrl(failedTrack, '', { bypassCache: true, forceOnline: true }).then(fresh => {
        if (seqNow !== loadSequence) return;
        if (fresh?.url) playNativeAudio(fresh.url, 'mp3', true);
        else playItunesPreviewFallback(failedTrack, seqNow);
      }).catch(() => {
        if (seqNow === loadSequence) playItunesPreviewFallback(failedTrack, seqNow);
      });
      return;
    }
    if (activeSourceMode === 'mp3' && audioFallbackTriedForSeq !== loadSequence) {
      audioFallbackTriedForSeq = loadSequence;
      playItunesPreviewFallback(current, loadSequence);
    } else {
      toast('Bấm nút Phát để bắt đầu nghe nhạc.');
    }
  });
}

function recordRecent(id) {
  recent = [id, ...recent.filter(entry => entry !== id)].slice(0, 20);
  save();
  if (view === 'recent') renderContent();
}

async function loadTrack(id, autoplay = true, preferredSource = null) {
  const track = getTrack(id);
  if (!track) return;
  loadSequence += 1;
  const seq = loadSequence;
  current = track;
  queueIndex = queue.indexOf(id);
  if (queueIndex === -1) {
    queue = [id, ...queue];
    queueIndex = 0;
  }

  const oldUrl = localAudioUrl;
  localAudioUrl = null;
  if (oldUrl) URL.revokeObjectURL(oldUrl);

  renderCurrent();
  save();
  if (view === 'now') loadLyricsForTrack(current.id);

  const localEntry = localMedia.get(id);
  if (preferredSource === 'local' || (!preferredSource && localEntry?.audio)) {
    if (localEntry?.audio) {
      localAudioUrl = URL.createObjectURL(localEntry.audio);
      playNativeAudio(localAudioUrl, 'local', autoplay);
      return;
    }
  }

  if (preferredSource === 'studio' || (!preferredSource && trackById.has(id))) {
    playNativeAudio('assets/audio/' + id + '.mp3', 'studio', autoplay);
    return;
  }

  if (preferredSource === 'preview' && track.previewUrl) {
    playNativeAudio(track.previewUrl, 'preview', autoplay);
    return;
  }

  if (!autoplay) {
    activeEngine = 'audio';
    activeSourceMode = (isNativeMobileApp || spotubeServerBase) ? 'mp3' : 'preview';
    syncTransport();
    syncTime();
    return;
  }

  // Standalone Native iOS/Android 5G & Offline Audio Engine (Zero PC required!)
  if (isNativeMobileApp && preferredSource !== 'youtube-mv') {
    if (MobileAudio?.hasOfflineTrack?.(track.id)) {
      const offlineStream = await MobileAudio.resolveStreamUrl(track);
      if (seq !== loadSequence) return;
      if (offlineStream?.url) {
        playNativeAudio(offlineStream.url, 'local', true);
        return;
      }
    }
    const cloudUrl = getCloudAudioUrl(track.id);
    if (cloudUrl) {
      playNativeAudio(cloudUrl, 'mp3', true);
      return;
    }
    if (!isTrackReadyOffline(track.id) && !MobileAudio?.hasCachedStream?.(track.id)) {
      document.body.classList.add('is-loading');
      toast('Đang tải nhanh “' + track.title + '”…');
    }
    const stream = await MobileAudio.resolveStreamUrl(track);
    if (seq !== loadSequence) return;
    if (stream?.url) {
      if (stream.videoId && !track.videoId) registerTrack({...track, videoId: stream.videoId});
      playNativeAudio(stream.url, stream.offline ? 'local' : 'mp3', true);
      return;
    }
    document.body.classList.remove('is-loading');
  }

  // Synchronous Spotube MP3 stream (PC / LAN server)
  if (spotubeServerBase && preferredSource !== 'youtube-mv') {
    if (!serverCachedMp3.has(sanitizeTrackId(track.id))) {
      document.body.classList.add('is-loading');
      toast('Đang tải nhanh “' + track.title + '”…');
    }
    playNativeAudio(buildServerAudioUrl(track), 'mp3', true);
    return;
  }

  if (!spotubeServerBase) {
    await serverCheckPromise;
    if (seq !== loadSequence) return;
    if (spotubeServerBase && preferredSource !== 'youtube-mv') {
      document.body.classList.add('is-loading');
      playNativeAudio(buildServerAudioUrl(track), 'mp3', true);
      return;
    }
  }

  // Direct Ad-Free Cloud Audio File (M4A/MP3 on CDN — zero YouTube IFrame, zero ads!)
  if (!isNativeMobileApp && !spotubeServerBase && preferredSource !== 'youtube-mv') {
    const cloudUrl = getCloudAudioUrl(track.id);
    if (cloudUrl) {
      playNativeAudio(cloudUrl, 'mp3', true);
      return;
    }
  }

  if (preferredSource === 'youtube-mv') {
    let vid = track.videoId && !unavailableVideos.has(track.videoId) ? track.videoId : '';
    if (!vid) {
      const matches = await Spotube.findYouTubeMatches(track.title, track.artist);
      if (seq !== loadSequence) return;
      vid = matches[0]?.videoId || '';
    }
    if (vid) {
      if (!chartDialog.open) openSourcesDialog(track.id);
      playYouTubeVideo(vid, track, seq);
      return;
    }
  }

  const ok = await playItunesPreviewFallback(track, seq);
  if (seq !== loadSequence) return;
  if (!ok && track.url) openSourcesDialog(track.id, 'apple');
}

function togglePlayPause() {
  if (activeEngine === 'youtube') {
    if (ytEngine && ytPlaying) ytEngine.pauseVideo();
    else if (ytEngine && activeVideoId) ytEngine.playVideo();
    else loadTrack(current.id, true);
    return;
  }
  if (!audio.src) { loadTrack(current.id, true); return; }
  if (audio.paused) playAudioElement();
  else audio.pause();
}

function seekToTime(sec) {
  const dur = getDuration();
  if (!dur) return;
  const clamped = Math.max(0, Math.min(dur, sec));
  if (activeEngine === 'youtube' && ytEngine?.seekTo) {
    ytEngine.seekTo(clamped, true);
    ytCurrentTime = clamped;
  } else if (Number.isFinite(audio.duration)) {
    audio.currentTime = clamped;
  }
  syncTime();
}

function handleTrackEnded() {
  if (sleepTimerMode === 'track') {
    clearSleepTimer();
    toast('Hẹn giờ tắt nhạc: Đã dừng sau khi hết bài.');
    return;
  }
  if (repeat) {
    seekToTime(0);
    if (activeEngine === 'youtube' && ytEngine) ytEngine.playVideo();
    else playAudioElement();
    return;
  }
  if (autoAdvance) move(1, true);
}

function start(ids, id = ids[0]) {
  const valid = ids.filter(entry => Boolean(getTrack(entry)));
  if (!valid.length) return;
  const target = valid.includes(id) ? id : valid[0];
  queueContext = [...valid];
  queue = [...valid];
  if (shuffled) randomizeNext(target);
  loadTrack(target, true);
}

function randomizeNext(id) {
  const rest = queue.filter(entry => entry !== id);
  for (let i = rest.length - 1; i > 0; i--) {
    const index = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[index]] = [rest[index], rest[i]];
  }
  queue = [id, ...rest];
}

function move(offset, automatic = false) {
  if (offset < 0 && (getCurrentTime() > 3 || queueIndex === 0)) { seekToTime(0); return; }
  const id = queue[queueIndex + offset];
  if (id) loadTrack(id, true);
  else if (!automatic) toast('Bạn đã đến cuối hàng đợi.');
}

/* =========================================================
   5-Band Web Audio EQ & Visualizer
   ========================================================= */

function initAudioGraph() {
  if (isNativeMobileApp || analyser || !location.protocol.startsWith('http') || audio.crossOrigin !== 'anonymous') return;
  try {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;
    audioCtx = new AudioContextCtor();
    const source = audioCtx.createMediaElementSource(audio);
    eqFilters = EQ_FREQS.map((spec, idx) => {
      const filter = audioCtx.createBiquadFilter();
      filter.type = spec.type;
      filter.frequency.value = spec.freq;
      filter.Q.value = 1.0;
      filter.gain.value = eqGains[idx] || 0;
      return filter;
    });
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.8;
    let node = source;
    eqFilters.forEach(filter => { node.connect(filter); node = filter; });
    node.connect(analyser);
    analyser.connect(audioCtx.destination);
    freqData = new Uint8Array(analyser.frequencyBinCount);
  } catch {
    analyser = null;
    eqFilters = [];
  }
}

function applyEQGains() {
  eqFilters.forEach((filter, idx) => {
    if (filter && audioCtx) filter.gain.setTargetAtTime(eqGains[idx] || 0, audioCtx.currentTime, 0.02);
  });
  $('.tool-eq')?.classList.toggle('active', eqGains.some(g => g !== 0) || playbackRate !== 1);
}

function renderEQDialog() {
  $('#eq-presets').innerHTML = Object.entries(EQ_PRESETS).map(([key, item]) =>
    '<button type="button" class="chip' + (eqPreset === key ? ' active' : '') + '" data-action="eq-preset" data-id="' + key + '">' + item.name + '</button>'
  ).join('');

  const bandsEl = $('#eq-bands');
  bandsEl.innerHTML = EQ_FREQS.map((spec, idx) => {
    const val = eqGains[idx] || 0;
    const pct = ((val + 12) / 24) * 100;
    return '<div class="eq-band">'
      + '<span class="eq-band-db" id="eq-db-' + idx + '">' + (val > 0 ? '+' : '') + val + 'dB</span>'
      + '<input type="range" min="-12" max="12" step="1" value="' + val + '" data-band="' + idx + '" style="--fill:' + pct + '%" aria-label="' + spec.label + '">'
      + '<label>' + spec.label + '</label></div>';
  }).join('');

  bandsEl.querySelectorAll('input[type="range"]').forEach(input => {
    input.addEventListener('input', event => {
      const idx = Number(event.target.dataset.band);
      const val = Number(event.target.value);
      eqGains[idx] = val;
      eqPreset = 'custom';
      event.target.style.setProperty('--fill', (((val + 12) / 24) * 100) + '%');
      $('#eq-db-' + idx).textContent = (val > 0 ? '+' : '') + val + 'dB';
      $('#eq-presets').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      applyEQGains();
      save();
    });
  });

  $('#speed-value').textContent = playbackRate.toFixed(2) + '×';
  $('#speed-presets').querySelectorAll('.chip').forEach(btn => btn.classList.toggle('active', Number(btn.dataset.id) === playbackRate));
}

let cachedVizColors = null;
let cachedVizColorsAt = 0;
let lastVizDraw = 0;
const isCoarsePointer = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

function drawVisualizerFrame(now = performance.now()) {
  const canvas = $('#stage-visualizer');
  const playing = isPlaying();
  if (canvas && view === 'now' && (!isCoarsePointer || now - lastVizDraw >= 32)) {
    lastVizDraw = now;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const bars = 28, gap = 3, barW = (w - gap * (bars - 1)) / bars;
      let hasLive = false;
      if (playing && activeEngine === 'audio' && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        for (let i = 0; i < freqData.length; i++) { if (freqData[i] > 2) { hasLive = true; break; } }
      }
      if (!cachedVizColors || now - cachedVizColorsAt > 1000) {
        const st = getComputedStyle(document.documentElement);
        cachedVizColors = [
          st.getPropertyValue('--accent').trim() || '#38e8ff',
          st.getPropertyValue('--accent-2').trim() || '#9b76ff'
        ];
        cachedVizColorsAt = now;
      }
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, cachedVizColors[0]);
      grad.addColorStop(1, cachedVizColors[1]);
      ctx.fillStyle = grad;
      const t = now / 220;
      for (let i = 0; i < bars; i++) {
        let norm;
        if (playing && hasLive) {
          const bin = Math.min(freqData.length - 1, Math.floor((i / bars) * (freqData.length * 0.85)));
          norm = Math.max(0.1, freqData[bin] / 255);
        } else if (playing) {
          const w1 = Math.sin(t + i * 0.42) * 0.34 + 0.42;
          const w2 = Math.cos(t * 1.45 - i * 0.27) * 0.24 + 0.24;
          const c = 1 - Math.abs(i - bars / 2) / (bars * 0.72);
          norm = Math.max(0.12, Math.min(0.92, (w1 + w2) * c));
        } else {
          norm = 0.08 + Math.sin(i * 0.55) * 0.03;
        }
        const bh = Math.max(3, norm * h);
        const x = i * (barW + gap), y = h - bh;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, barW, bh, 2);
        else ctx.fillRect(x, y, barW, bh);
        ctx.fill();
      }
    }
  }
  if (playing) {
    highlightLyrics();
    visualizerRAF = requestAnimationFrame(drawVisualizerFrame);
  } else { cancelAnimationFrame(visualizerRAF); visualizerRAF = null; }
}

/* =========================================================
   Sleep Timer
   ========================================================= */

function clearSleepTimer() {
  clearInterval(sleepInterval);
  sleepInterval = null;
  sleepTimerMode = null;
  sleepEndTime = 0;
  updateSleepTimerUI();
}

function setSleepTimer(option) {
  clearSleepTimer();
  if (option === '0' || option === 0) { toast('Đã hủy hẹn giờ tắt nhạc'); return; }
  if (option === 'track') {
    sleepTimerMode = 'track';
    toast('Nhạc sẽ tự dừng sau khi hết bài hiện tại');
    updateSleepTimerUI();
    return;
  }
  const mins = Number(option);
  if (mins > 0) {
    sleepTimerMode = 'countdown';
    sleepEndTime = Date.now() + mins * 60 * 1000;
    toast(`Đã hẹn giờ tắt nhạc sau ${mins} phút`);
    sleepInterval = setInterval(() => {
      const rem = Math.max(0, Math.ceil((sleepEndTime - Date.now()) / 1000));
      if (rem <= 0) {
        clearSleepTimer();
        if (activeEngine === 'youtube' && ytEngine) ytEngine.pauseVideo();
        audio.pause();
        toast('Hẹn giờ tắt nhạc: Chúc ngủ ngon ☾');
      } else updateSleepTimerUI();
    }, 1000);
    updateSleepTimerUI();
  }
}

function updateSleepTimerUI() {
  const badge = $('#timer-badge'), status = $('#timer-status'), cancelBtn = $('#timer-cancel');
  const active = Boolean(sleepTimerMode);
  $('.tool-timer')?.classList.toggle('active', active);
  if (cancelBtn) cancelBtn.hidden = !active;
  if (!active) {
    badge.hidden = true;
    badge.textContent = '';
    if (status) status.textContent = 'Chọn thời gian để Jessica Music tự động tạm dừng phát nhạc.';
  } else if (sleepTimerMode === 'track') {
    badge.hidden = false;
    badge.textContent = 'Hết bài';
    if (status) status.textContent = 'Đang hẹn giờ: Tự dừng khi hết bài hiện tại.';
  } else {
    const rem = Math.max(0, Math.ceil((sleepEndTime - Date.now()) / 1000));
    badge.hidden = false;
    badge.textContent = time(rem);
    if (status) status.textContent = `Còn ${time(rem)} sẽ tự động tắt nhạc.`;
  }
}

/* =========================================================
   Synced / Plain Lyrics Engine (LRCLIB + Local LRC)
   ========================================================= */

const LYRIC_OFFSETS_KEY = 'jessica_lyric_offsets_v1';
let lyricOffsets = {};
try { lyricOffsets = JSON.parse(localStorage.getItem(LYRIC_OFFSETS_KEY) || '{}') || {}; } catch { lyricOffsets = {}; }
let lyricsFetchedDuration = 0;

function getLyricOffset(id = current?.id) {
  return Number(lyricOffsets[id]) || 0;
}

function updateLyricOffsetUI() {
  const lbl = $('#lyric-offset-val');
  if (!lbl) return;
  const v = getLyricOffset(current?.id);
  lbl.textContent = (v > 0 ? '+' : '') + v.toFixed(1) + 's';
  lbl.classList.toggle('active', Math.abs(v) > 0.01);
}

function adjustLyricOffset(delta) {
  if (!current?.id) return;
  const next = Math.round(((Number(lyricOffsets[current.id]) || 0) + delta) * 10) / 10;
  if (Math.abs(next) < 0.05) delete lyricOffsets[current.id];
  else lyricOffsets[current.id] = Math.max(-60, Math.min(60, next));
  try { localStorage.setItem(LYRIC_OFFSETS_KEY, JSON.stringify(lyricOffsets)); } catch {}
  updateLyricOffsetUI();
  lyricIndex = -1;
  highlightLyrics();
}

function resetLyricOffset() {
  if (!current?.id) return;
  delete lyricOffsets[current.id];
  try { localStorage.setItem(LYRIC_OFFSETS_KEY, JSON.stringify(lyricOffsets)); } catch {}
  updateLyricOffsetUI();
  lyricIndex = -1;
  highlightLyrics();
  toast('Đã đặt lại đồng bộ lời về 0.0s');
}

function readLyricLines(lyrics) {
  const source = String(lyrics || '').replace(/^\uFEFF/, '');
  const offset = Number(source.match(/^\[offset:([+-]?\d+)\]/im)?.[1] || 0) / 1000;
  const entries = [];
  const plain = [];
  for (const line of source.split(/\r?\n/)) {
    if (/^\s*\[[a-z]+\s*:/i.test(line)) continue;
    const stamps = [...line.matchAll(/\[(\d+):(\d{1,2})(?:[.:](\d{1,3}))?\]/g)];
    if (!stamps.length) { plain.push(line); continue; }
    const text = line.slice(stamps.at(-1).index + stamps.at(-1)[0].length).trim();
    for (const [, m, s, f] of stamps) {
      entries.push({at: Math.max(0, Number(m) * 60 + Number(s) + Number('0.' + (f || 0)) + offset), text});
    }
  }
  if (entries.some(e => e.text)) return entries.sort((a, b) => a.at - b.at);
  return plain.join('\n').trim() ? plain.filter(l => l.trim()).map(text => ({at: null, text})) : [];
}

function highlightLyrics() {
  if (view !== 'now' || lyricMode !== 'synced' || lyricsTrackId !== current.id || lyricLines[0]?.at == null) return;
  const box = $('#stage-lyrics-scroll');
  if (!box) return;
  const playbackTime = getCurrentTime() + getLyricOffset(current.id) + 0.12;
  const active = lyricLines.findLastIndex(line => line.at <= playbackTime);
  if (active === lyricIndex) return;
  box.children[lyricIndex]?.classList.remove('active');
  lyricIndex = active;
  const line = box.children[active];
  if (!line) return;
  line.classList.add('active');

  if (performance.now() < lyricFollowAfter) return;
  const lineRect = line.getBoundingClientRect();
  if (matchMedia('(max-width: 720px)').matches) {
    const visibleTop = $('.topbar').getBoundingClientRect().bottom;
    const visibleBottom = $('.player').getBoundingClientRect().top;
    const center = (visibleTop + visibleBottom) / 2;
    if (box.getBoundingClientRect().top > center || visibleBottom <= visibleTop) return;

    const lineCenter = (lineRect.top + lineRect.bottom) / 2;
    if (lineCenter < visibleTop || lineCenter > visibleBottom - 28) {
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      window.scrollBy({top: lineCenter - center, behavior});
    }
    return;
  }

  const targetScroll = box.scrollTop + (lineRect.top - box.getBoundingClientRect().top) - (box.clientHeight - line.offsetHeight) / 2;
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  box.scrollTo({ top: Math.max(0, targetScroll), behavior });
}

function deferLyricFollow() {
  if (view === 'now') lyricFollowAfter = performance.now() + 5000;
}

window.addEventListener('touchstart', deferLyricFollow, {passive: true});
window.addEventListener('touchmove', deferLyricFollow, {passive: true});
window.addEventListener('wheel', deferLyricFollow, {passive: true});

function renderStageLyrics() {
  const box = $('#stage-lyrics-scroll');
  if (!box) return;
  if (lyricMode === 'plain') {
    const plainLines = lyricPlainText
      ? lyricPlainText.split(/\r?\n/).filter(l => l.trim())
      : lyricLines.map(l => l.text).filter(Boolean);
    if (!plainLines.length) {
      box.innerHTML = '<p class="stage-lyric-line active">Chưa có lời bài hát cho bản nhạc này.</p>';
      return;
    }
    box.replaceChildren(...plainLines.map(text => {
      const p = document.createElement('p');
      p.className = 'stage-lyric-line active';
      p.style.color = 'rgba(245,247,251,0.82)';
      p.style.fontSize = '18px';
      p.style.fontWeight = '500';
      p.textContent = text;
      return p;
    }));
    box.scrollTop = 0;
    return;
  }

  if (!lyricLines.length) {
    box.innerHTML = trackById.has(lyricsTrackId)
      ? '<p class="stage-lyric-line active">Bản nhạc không lời (Instrumental) độc quyền từ Jessica Studio ♫</p>'
      : '<p class="stage-lyric-line">Chưa tìm thấy lời đồng bộ trên LRCLIB. Bạn có thể tự gắn tệp .lrc trong Nguồn phát.</p>';
    return;
  }

  const seekable = lyricsTrackId === current.id && lyricLines[0].at != null;
  box.replaceChildren(...lyricLines.map(line => {
    const el = document.createElement(seekable && line.text ? 'button' : 'p');
    el.className = 'stage-lyric-line';
    el.textContent = line.text;
    if (!line.text) el.hidden = true;
    if (el.tagName === 'BUTTON') {
      el.type = 'button';
      el.addEventListener('click', () => seekToTime(Math.max(0, line.at - getLyricOffset(current.id))));
    }
    return el;
  }));
  lyricIndex = -1;
  box.scrollTop = 0;
  highlightLyrics();
}

async function loadLyricsForTrack(id) {
  const track = getTrack(id);
  if (!track) return;
  lyricsTrackId = id;
  lyricIndex = -1;
  lyricPlainText = '';

  const localText = localMedia.get(id)?.lyrics || '';
  if (localText) {
    lyricSourceLabel = 'Local LRC';
    lyricLines = readLyricLines(localText);
    lyricPlainText = lyricLines.map(l => l.text).filter(Boolean).join('\n');
    renderStageLyrics();
    return;
  }

  if (trackById.has(id)) {
    lyricSourceLabel = 'Instrumental';
    lyricLines = [];
    renderStageLyrics();
    return;
  }

  const box = $('#stage-lyrics-scroll');
  if (box) box.innerHTML = '<div class="loading-banner"><span class="spinner"></span><span>Đang tải lời bài hát đồng bộ (LRCLIB)…</span></div>';

  const targetDur = Math.round((Number.isFinite(audio.duration) && audio.duration > 20 ? audio.duration : (track.seconds || 0)));
  lyricsFetchedDuration = targetDur;
  const fetched = await Spotube.fetchSyncedLyrics(track.title, track.artist, targetDur);
  if (lyricsTrackId !== id) return;
  if (fetched?.lyrics) {
    lyricSourceLabel = fetched.synced ? 'LRCLIB Synced' : 'LRCLIB Plain';
    lyricLines = readLyricLines(fetched.lyrics);
    lyricPlainText = fetched.plainLyrics || lyricLines.map(l => l.text).filter(Boolean).join('\n');
  } else {
    lyricSourceLabel = '';
    lyricLines = [];
  }
  updateLyricOffsetUI();
  renderStageLyrics();
}

/* =========================================================
   Sources, MV & Local Media Dialog
   ========================================================= */

async function openSourcesDialog(id = current.id, mode = null) {
  const track = getTrack(id);
  if (!track) return;
  activeSourceTrackId = id;
  $('#chart-dialog-title').textContent = track.title;
  $('#chart-dialog-artist').innerHTML = artistButton(track.artist, track.artistId);
  const art = $('#chart-dialog-art');
  if (track.artwork) { art.src = track.artwork; art.hidden = false; } else art.hidden = true;
  const rankBadge = $('#chart-dialog-rank');
  if (track.rank) { rankBadge.textContent = '#' + track.rank; rankBadge.hidden = false; } else rankBadge.hidden = true;

  $('#chart-playback-status').textContent = '';
  $('#chart-files').open = mode === 'files';
  mediaForm.reset();
  $('#media-status').textContent = '';
  const entry = localMedia.get(id);
  $('#media-current').textContent = [entry?.audioName, entry?.lyricsName].filter(Boolean).join(' · ');
  $('[data-action="chart-local"]').hidden = !entry?.audio;
  $('[data-action="chart-lyrics"]').hidden = !entry?.lyrics;
  $('[data-action="chart-clear-media"]').hidden = !(entry?.audio || entry?.lyrics);
  $('[data-action="chart-video"]').hidden = trackById.has(id);
  $('[data-action="chart-audio-preview"]').hidden = !track.previewUrl;
  $('[data-action="chart-preview"]').hidden = !track.url;

  if (!chartDialog.open) chartDialog.showModal();
  else if (mode === 'files' && chartDialog.classList.contains('docked')) setChartDocked(false);

  if (mode === 'apple' && track.url) loadApplePreviewInDialog(track);
  else if (activeEngine === 'youtube' && current.id === id && ytEngine) {
    mountYouTubeIframeIn($('#chart-player'));
    $('[data-action="chart-dock"]').hidden = false;
  } else {
    $('#chart-player').replaceChildren();
    $('[data-action="chart-dock"]').hidden = true;
  }

  if (!trackById.has(id)) {
    $('#spotube-sources-section').hidden = false;
    loadSpotubeAlternativeMatches(track);
  } else $('#spotube-sources-section').hidden = true;
}

async function loadSpotubeAlternativeMatches(track) {
  const container = $('#spotube-matches');
  container.innerHTML = '<div class="loading-banner"><span class="spinner"></span><span>Đang quét nguồn âm thanh Jessica Engine…</span></div>';
  const matches = await Spotube.findYouTubeMatches(track.title, track.artist);
  if (activeSourceTrackId !== track.id) return;
  if (!matches.length) {
    container.innerHTML = '<p class="media-hint">Không tìm thấy nguồn thay thế từ Piped lúc này.</p>';
    return;
  }
  container.innerHTML = matches.map(m =>
    '<button type="button" class="source-match-row' + (m.videoId === activeVideoId ? ' active' : '') + '" data-action="pick-yt-source" data-id="' + escapeHTML(m.videoId) + '" data-track-id="' + escapeHTML(track.id) + '">'
    + (m.thumbnail ? '<img src="' + escapeHTML(m.thumbnail) + '" alt="" loading="lazy">' : '')
    + '<span class="source-match-meta"><strong>' + escapeHTML(m.title) + '</strong><small>' + escapeHTML(m.channel) + (m.duration ? ' · ' + time(m.duration) : '') + '</small></span>'
    + '<span class="source-pill yt">' + (m.videoId === activeVideoId ? 'Đang phát' : 'Chọn') + '</span></button>'
  ).join('');
}

function loadApplePreviewInDialog(track) {
  stopYouTubeEngine(false);
  audio.pause();
  activeSourceMode = 'apple';
  const embedUrl = new URL(track.url);
  embedUrl.hostname = 'embed.music.apple.com';
  embedUrl.searchParams.set('theme', 'dark');
  const iframe = document.createElement('iframe');
  iframe.title = track.title + ' · Apple Music';
  iframe.src = embedUrl.href;
  iframe.allow = 'autoplay; encrypted-media; fullscreen';
  iframe.height = '175';
  $('#chart-player').replaceChildren(iframe);
  $('[data-action="chart-dock"]').hidden = false;
}

function setChartDocked(docked) {
  const wasYt = activeEngine === 'youtube' && ytEngine?.getIframe?.()?.parentElement === $('#chart-player');
  chartDialog.close();
  chartDialog.classList.toggle('docked', docked);
  const node = $('[data-action="chart-dock"]');
  node.innerHTML = svg(docked ? 'maximize' : 'minimize');
  if (docked) chartDialog.show(); else chartDialog.showModal();
  if (wasYt) mountYouTubeIframeIn($('#chart-player'));
}

chartDialog.addEventListener('close', () => {
  if (chartDialog.open) return;
  if (activeEngine === 'youtube' && ytEngine) mountYouTubeIframeIn($('#yt-engine-host'));
  else $('#chart-player').replaceChildren();
  chartDialog.classList.remove('docked');
});

function measureAudio(file) {
  return new Promise((resolve, reject) => {
    const probe = document.createElement('audio');
    const url = URL.createObjectURL(file);
    const timer = setTimeout(() => finish(null), 8000);
    function finish(d) {
      clearTimeout(timer);
      probe.onloadedmetadata = probe.onerror = null;
      probe.removeAttribute('src');
      probe.load();
      URL.revokeObjectURL(url);
      if (Number.isFinite(d) && d > 0) resolve(d);
      else reject(new Error('Không đọc được tệp audio. Hãy thử MP3, M4A hoặc WAV.'));
    }
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => finish(probe.duration);
    probe.onerror = () => finish(null);
    probe.src = url;
  });
}

async function deleteLocalMedia(id) {
  try {
    const db = await mediaDatabase;
    await new Promise((resolve, reject) => {
      const tx = db.transaction('tracks', 'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      tx.objectStore('tracks').delete(id);
    });
    localMedia.delete(id);
    renderContent();
    if (chartDialog.open && activeSourceTrackId === id) openSourcesDialog(id, 'files');
    toast('Đã xóa tệp lưu cục bộ');
  } catch { toast('Không thể xóa tệp.'); }
}

mediaForm.addEventListener('submit', async event => {
  event.preventDefault();
  const audioFile = mediaForm.elements.audio.files[0];
  const lyricsFile = mediaForm.elements.lyrics.files[0];
  const status = $('#media-status');
  if (!audioFile && !lyricsFile) { status.textContent = 'Chọn tệp audio hoặc lời bài hát.'; return; }
  const id = activeSourceTrackId;
  const entry = {...localMedia.get(id), id};
  const submit = mediaForm.querySelector('[type="submit"]');
  submit.disabled = true;
  status.textContent = 'Đang lưu tệp…';
  try {
    if (audioFile) { entry.seconds = await measureAudio(audioFile); entry.audio = audioFile; entry.audioName = audioFile.name; }
    if (lyricsFile) {
      if (lyricsFile.size > 1024 * 1024) throw new Error('Tệp lời cần nhỏ hơn 1 MB.');
      entry.lyrics = await lyricsFile.text();
      if (!readLyricLines(entry.lyrics).length) throw new Error('Tệp lời trống hoặc sai định dạng.');
      entry.lyricsName = lyricsFile.name;
    }
    const db = await mediaDatabase;
    await new Promise((resolve, reject) => {
      const tx = db.transaction('tracks', 'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      tx.objectStore('tracks').put(entry);
    });
    localMedia.set(id, entry);
    if (current.id === id && audioFile) loadTrack(id, true, 'local');
    renderContent();
    if (chartDialog.open && activeSourceTrackId === id) chartDialog.close();
    if (lyricsFile && view === 'now' && current.id === id) loadLyricsForTrack(id);
    toast(audioFile ? 'Đã lưu audio trên máy.' : 'Đã lưu lời bài hát .lrc.');
  } catch (err) {
    status.textContent = err?.message || 'Không thể lưu tệp.';
  } finally { submit.disabled = false; }
});

async function restoreMedia() {
  try {
    const db = await mediaDatabase;
    const entries = await new Promise((resolve, reject) => {
      const req = db.transaction('tracks').objectStore('tracks').getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    entries.forEach(entry => localMedia.set(entry.id, entry));
    if (entries.length) renderContent();
  } catch {}
}

/* =========================================================
   UI Components: Carousels, Now Playing Stage, Lists
   ========================================================= */

function renderSidebar() {
  const isArtist = view === 'artists' || view.startsWith('artist:');
  document.querySelectorAll('.nav button, .mobile-nav button').forEach(node => {
    const active = node.dataset.view === view || (node.dataset.view === 'artists' && isArtist);
    node.classList.toggle('active', active);
    if (active) node.setAttribute('aria-current', 'page');
    else node.removeAttribute('aria-current');
  });

  $('#side-playlists').innerHTML = playlists.map(item =>
    '<button class="side-pl-item' + (view === item.id ? ' active' : '') + '" data-view="' + escapeHTML(item.id) + '">'
    + '<span class="side-pl-dot" aria-hidden="true"></span>'
    + '<span>' + escapeHTML(item.title) + '</span></button>'
  ).join('');

  $('#btn-back').disabled = historyPos <= 0;
  $('#btn-forward').disabled = historyPos >= historyStack.length - 1;
}

function shelfHTML(id, title, countText, cardsHTML) {
  return '<section class="shelf-section">'
    + '<div class="shelf-head"><h2>' + escapeHTML(title) + '</h2>'
    + '<div class="shelf-controls"><span class="shelf-count">' + escapeHTML(countText) + '</span>'
    + '<div class="shelf-arrows">'
    + '<button type="button" class="shelf-arrow" data-action="shelf-scroll" data-id="' + id + '|-1" aria-label="Cuộn trái">' + svg('chev-left') + '</button>'
    + '<button type="button" class="shelf-arrow" data-action="shelf-scroll" data-id="' + id + '|1" aria-label="Cuộn phải">' + svg('chev-right') + '</button>'
    + '</div></div></div>'
    + '<div class="shelf-row" id="shelf-' + id + '">' + cardsHTML + '</div>'
    + '</section>';
}

function mixTrackCard(track, contextIds) {
  const cached = isTrackReadyOffline(track.id);
  return '<button type="button" class="mix-card' + (track.id === current.id ? ' current' : '') + '" data-track="' + escapeHTML(track.id) + '" data-action="track" data-id="' + escapeHTML(track.id) + '" data-context="' + escapeHTML(contextIds) + '">'
    + '<div class="mix-art-box">'
    + cover(track)
    + (cached ? '<span class="mix-badge mp3">Offline</span>' : (track.rank ? '<span class="mix-badge">#' + track.rank + '</span>' : ''))
    + '<span class="mix-play-fab">' + svg('play') + '</span>'
    + '</div>'
    + '<strong>' + escapeHTML(track.title) + '</strong>'
    + '<small>' + escapeHTML(track.artist) + '</small>'
    + '</button>';
}

function featuredPlaylistCard(item) {
  const firstTrack = getTrack(item.tracks?.[0]) || tracks[0];
  return '<button type="button" class="mix-card" data-view="' + escapeHTML(item.id) + '">'
    + '<div class="mix-art-box">'
    + cover(firstTrack)
    + '<span class="mix-badge">' + escapeHTML(item.badge || ((item.tracks?.length || 0) + ' bài')) + '</span>'
    + '<span class="mix-play-fab">' + svg('play') + '</span>'
    + '</div>'
    + '<strong>' + escapeHTML(item.title) + '</strong>'
    + '<small>' + escapeHTML(item.note || 'Playlist') + '</small>'
    + '</button>';
}

function artistCard(artist) {
  const following = followedArtists.has(artist.name);
  const sub = artist.bestRank === 0
    ? 'JessicaAI Studio'
    : artist.chartCount
      ? (artist.bestRank <= 100 ? `Top #${artist.bestRank} · ${artist.chartCount} bài` : `Nổi bật · ${artist.chartCount} bài`)
      : (artist.genre || 'Nghệ sĩ Jessica Music');
  return '<article class="artist-card">'
    + '<button type="button" class="artist-card-open" data-action="open-artist" data-id="' + escapeHTML(artist.name) + '"' + (artist.artistId ? attr('data-artist-id', artist.artistId) : '') + '>'
    + '<div class="artist-avatar-wrap">'
    + '<img class="artist-avatar" src="' + escapeHTML(artist.avatar || 'assets/icon-192.png') + '" alt="" decoding="async" referrerpolicy="no-referrer">'
    + (artist.verified || artist.bestRank > 100 ? '<span class="artist-verified" title="Xác minh">' + svg('verified') + '</span>' : '')
    + '</div>'
    + '<strong>' + escapeHTML(artist.name) + '</strong>'
    + '<small>' + escapeHTML(sub) + '</small>'
    + '</button>'
    + '<button type="button" class="artist-card-follow' + (following ? ' following' : '') + '" data-action="follow-artist" data-id="' + escapeHTML(artist.name) + '">' + (following ? 'Đang theo dõi' : 'Theo dõi') + '</button>'
    + '</article>';
}

function trackRows(items, empty, playlistId = '') {
  if (!items.length) return '<div class="empty">' + empty + '</div>';
  const context = items.map(track => track.id).join(',');
  return '<div class="track-list">' + items.map(track => {
    const removeBtn = playlistId ? button('remove-track', 'close', 'Gỡ khỏi playlist', playlistId + '|' + track.id) : '';
    const isCached = serverCachedMp3.has(sanitizeTrackId(track.id));
    const hasCloudFull = Boolean(getCloudAudioUrl(track.id));
    const srcPill = isCached ? '<span class="source-pill mp3">Offline</span>'
      : localMedia.get(track.id)?.audio ? '<span class="source-pill local">Local</span>'
      : hasCloudFull ? '<span class="source-pill mp3">Full</span>'
      : (isNativeMobileApp || spotubeServerBase) ? '<span class="source-pill mp3">Full</span>'
      : track.source === 'spotube' ? '<span class="source-pill yt" title="Mở bằng App PC/Mobile để phát full bài">30s Preview</span>' : '';
    return '<div class="track-row' + (track.id === current.id ? ' current' : '') + (playlistId ? ' has-remove' : '') + '" data-track="' + escapeHTML(track.id) + '">'
      + '<button class="track-select" data-action="track" data-id="' + escapeHTML(track.id) + '" data-context="' + escapeHTML(context) + '">'
      + '<span class="cover-wrap">' + cover(track) + eqBars + '</span>'
      + '<span class="queue-meta"><strong>' + escapeHTML(track.title) + '</strong><small>' + escapeHTML(track.artist) + srcPill + '</small></span>'
      + '</button>'
      + '<span class="track-length">' + (track.seconds ? time(track.seconds) : '—') + '</span>'
      + likeButton(track.id)
      + button('add', 'plus', 'Thêm vào playlist', track.id)
      + removeBtn + '</div>';
  }).join('') + '</div>';
}

function chartRows(items, playlistId = '') {
  if (!items.length) return '<div class="empty">Không có bài hát nào khớp bộ lọc.</div>';
  const context = items.map(track => track.id).join(',');
  return '<div class="track-list chart-list">' + items.map(track => {
    const hasLocal = Boolean(localMedia.get(track.id)?.audio);
    const isCached = serverCachedMp3.has(sanitizeTrackId(track.id));
    const pillClass = hasLocal ? 'local' : isCached ? 'mp3' : spotubeServerBase ? 'mp3' : 'yt';
    const pillText = hasLocal ? 'Local' : isCached ? 'Offline' : spotubeServerBase ? 'Instant MP3' : 'Audio';
    const rankClass = track.rank <= 3 ? ' top-' + track.rank : '';
    const extraBtn = playlistId ? button('remove-track', 'close', 'Gỡ khỏi playlist', playlistId + '|' + track.id) : button('add', 'plus', 'Thêm vào playlist', track.id);
    return '<div class="chart-row' + (track.id === current.id ? ' current' : '') + '" data-track="' + escapeHTML(track.id) + '">'
      + '<span class="chart-rank' + rankClass + '">' + (track.rank || '•') + '</span>'
      + '<button class="track-select" data-action="track" data-id="' + escapeHTML(track.id) + '" data-context="' + escapeHTML(context) + '">'
      + '<span class="cover-wrap">' + cover(track) + eqBars + '</span>'
      + '<span class="queue-meta"><strong>' + escapeHTML(track.title) + '</strong><small>' + escapeHTML(track.artist) + '<span class="source-pill ' + pillClass + '">' + pillText + '</span></small></span>'
      + '<span class="chart-play">' + svg('play') + '</span>'
      + '</button>'
      + button('chart-details', 'source', 'Nguồn phát & LRC', track.id)
      + extraBtn + likeButton(track.id) + '</div>';
  }).join('') + '</div>';
}

function sectionHead(title, description, action = '') {
  return '<div class="section-head"><div><h2>' + title + '</h2>' + (description ? '<p>' + description + '</p>' : '') + '</div>' + action + '</div>';
}

function renderNowStageNextPill() {
  const pill = $('#now-next-pill');
  if (!pill) return;
  const nextId = queue[queueIndex + 1];
  const nextTrack = nextId ? getTrack(nextId) : null;
  if (!nextTrack) {
    pill.hidden = true;
    return;
  }
  pill.hidden = false;
  const ready = isTrackReadyOffline(nextTrack.id);
  pill.innerHTML = '<span class="ready-tag' + (ready ? '' : ' pending') + '">' + (ready ? 'READY' : 'NEXT') + '</span>'
    + '<span class="next-ready-text">Next: ' + escapeHTML(nextTrack.title) + ' — ' + escapeHTML(nextTrack.artist) + '</span>';
}

function renderNowStage() {
  const artLarge = current.artworkLarge || current.artwork || '';
  return '<section class="now-stage">'
    + (artLarge ? '<div class="now-stage-bg" style="background-image:url(\'' + escapeHTML(artLarge) + '\')"></div>' : '')
    + '<div class="now-stage-left">'
    + '<div class="now-stage-art-frame">'
    + cover({...current, artwork: artLarge || current.artwork})
    + '<div class="now-stage-viz"><canvas id="stage-visualizer" width="320" height="44" aria-hidden="true"></canvas></div>'
    + '</div>'
    + '<h1 class="now-stage-title">' + escapeHTML(current.title) + '</h1>'
    + '<p class="now-stage-artist">' + artistButton(current.artist, current.artistId) + '</p>'
    + '<button type="button" id="now-next-pill" class="next-ready-pill" data-action="next" title="Chuyển ngay sang bài tiếp theo"></button>'
    + '<div class="now-stage-actions">'
    + likeButton(current.id)
    + '<button type="button" class="outline" data-action="open-sources">' + svg('source') + ' Nguồn</button>'
    + '<button type="button" class="outline" data-action="download-mp3">' + svg('download') + ' Tải MP3</button>'
    + '<button type="button" class="outline" data-action="open-eq">' + svg('sliders') + ' EQ</button>'
    + '</div></div>'
    + '<div class="now-stage-right">'
    + '<div class="lyrics-mode-bar">'
    + '<div class="lyrics-segmented" role="tablist">'
    + '<button type="button" class="' + (lyricMode === 'synced' ? 'active' : '') + '" data-action="lyric-mode" data-id="synced">Synced</button>'
    + '<button type="button" class="' + (lyricMode === 'plain' ? 'active' : '') + '" data-action="lyric-mode" data-id="plain">Plain</button>'
    + '</div>'
    + '<div class="lyrics-sync-offset" title="Chỉnh độ trễ lời bài hát">'
    + '<button type="button" data-action="lyric-offset" data-id="-0.5" aria-label="Lùi lời 0.5 giây">−0.5s</button>'
    + '<button type="button" id="lyric-offset-val" data-action="lyric-offset-reset" class="' + (Math.abs(getLyricOffset(current.id)) > 0.01 ? 'active' : '') + '">' + (getLyricOffset(current.id) > 0 ? '+' : '') + getLyricOffset(current.id).toFixed(1) + 's</button>'
    + '<button type="button" data-action="lyric-offset" data-id="0.5" aria-label="Đẩy lời sớm 0.5 giây">+0.5s</button>'
    + '</div>'
    + '<button type="button" class="icon-button" data-action="open-sources" title="Gắn tệp lời .lrc" data-icon="files">' + svg('files') + '</button>'
    + '</div>'
    + '<div id="stage-lyrics-scroll" class="stage-lyrics-scroll"></div>'
    + '</div></section>';
}

function getFilteredChartTracks() {
  const q = normalize(chartQuery.trim());
  return chartTracks.filter(track => {
    if (chartFilter === 'cached' && !isTrackReadyOffline(track.id)) return false;
    if (chartFilter === 'liked' && !liked.has(track.id)) return false;
    if (q && !normalize(track.title + ' ' + track.artist).includes(q)) return false;
    return true;
  });
}

function renderChartListOnly() {
  const container = $('#chart-list-container');
  if (!container) return;
  const filtered = getFilteredChartTracks();
  const context = chartTracks.map(t => t.id).join(',');
  const spotlight = (chartFilter === 'all' && !chartQuery.trim())
    ? '<div class="spotlight-grid">' + chartTracks.slice(0, 3).map(track =>
        '<button type="button" class="spotlight-card rank-' + track.rank + '" data-action="track" data-id="' + escapeHTML(track.id) + '" data-context="' + escapeHTML(context) + '">'
        + '<img class="spotlight-art" src="' + escapeHTML(track.artwork) + '" alt="" loading="lazy">'
        + '<div class="spotlight-info"><span class="spotlight-rank">TOP #' + track.rank + '</span><strong>' + escapeHTML(track.title) + '</strong><small>' + escapeHTML(track.artist) + '</small></div>'
        + '<span class="spotlight-play">' + svg('play') + '</span></button>'
      ).join('') + '</div>'
    : '';
  container.innerHTML = spotlight + chartRows(filtered);
}

function renderArtistsListOnly() {
  const container = $('#artists-list-container');
  if (!container) return;
  const q = normalize(artistSearchQuery.trim());
  const localMatches = directoryArtists.filter(a => !q || normalize(a.name + ' ' + a.genre).includes(q));
  const followedList = directoryArtists.filter(a => followedArtists.has(a.name));
  const followedKeys = new Set(followedList.map(a => a.key));
  followedArtists.forEach(name => {
    const k = normalize(name);
    if (!followedKeys.has(k)) followedList.push({name, key: k, avatar: 'assets/icon-192.png', genre: 'Nghệ sĩ Jessica Music', verified: true});
  });

  let html = '';
  if (!q && followedList.length) {
    html += '<section class="section" style="margin-top:0">' + sectionHead('Đang theo dõi', followedList.length + ' nghệ sĩ') + '<div class="artists-grid">' + followedList.map(artistCard).join('') + '</div></section>';
  }
  if (q && artistDirectoryOnline.length) {
    const seen = new Set(localMatches.map(a => a.key));
    const fresh = artistDirectoryOnline.filter(a => !seen.has(a.key));
    if (fresh.length) html += '<section class="section" style="margin-top:0">' + sectionHead('Nghệ sĩ trực tuyến', 'Khám phá nghệ sĩ toàn cầu') + '<div class="artists-grid">' + fresh.map(artistCard).join('') + '</div></section>';
  }
  html += '<section class="section">' + sectionHead(q ? 'Nghệ sĩ khớp tìm kiếm' : 'Nghệ sĩ nổi bật', 'Bấm vào nghệ sĩ để nghe toàn bộ danh mục bài hát & album')
    + (localMatches.length ? '<div class="artists-grid">' + localMatches.map(artistCard).join('') + '</div>' : '<div class="empty">Gõ tên nghệ sĩ bất kỳ để tìm kiếm trực tuyến.</div>')
    + '</section>';
  container.innerHTML = html;
}

function collectionCard(item) {
  const track = trackById.get(item.tracks[0]) || tracks[0];
  return '<article class="card">'
    + '<div class="card-media">'
    + '<button type="button" class="card-cover-btn" data-view="' + item.id + '" aria-label="Mở playlist ' + escapeHTML(item.title) + '">'
    + '<span class="cover" style="--pos:' + track.pos + '" aria-hidden="true"><span class="card-badge">' + item.tracks.length + ' bài</span></span>'
    + '</button>'
    + '<button type="button" class="card-play-btn" data-action="collection" data-id="' + item.id + '" aria-label="Phát ' + escapeHTML(item.title) + '" title="Phát ngay">' + svg('play') + '</button>'
    + '</div>'
    + '<button type="button" class="card-meta-btn" data-view="' + item.id + '">'
    + '<strong>' + escapeHTML(item.title) + '</strong>'
    + '<small>' + escapeHTML(item.note || item.tracks.length + ' bài hát') + '</small>'
    + '</button>'
    + '</article>';
}

function renderContent() {
  const contentEl = $('#content');
  contentEl.classList.toggle('now-stage-content', view === 'now');

  const item = collection(view);
  const captions = {
    now: 'Now Playing', home: 'Khám phá', chart: 'Top 100 VN', artists: 'Nghệ sĩ',
    search: 'Tìm kiếm', library: 'Playlists', liked: 'Liked Songs',
    recent: 'Nghe gần đây', 'local-files': 'Local Tracks', downloads: 'Downloads & Offline', stats: 'Thống kê',
    settings: 'Settings & Multi-Theme Studio', 'sora-mixes': 'JessicaAI Mixes', 'discover-new': 'Khám phá bài hát mới'
  };
  const title = view.startsWith('artist:') ? activeArtistState.name : (item?.title || captions[view] || 'Khám phá');
  $('#breadcrumb').textContent = title;

  let markup = '';

  if (view === 'now') {
    markup = renderNowStage();
  } else if (view === 'home') {
    const genres = ['all', ...new Set(tracks.map(t => t.genre))];
    const filteredTracks = homeGenre === 'all' ? tracks : tracks.filter(t => t.genre === homeGenre);
    const chips = '<div class="chip-bar" role="group" aria-label="Lọc theo thể loại">'
      + genres.map(g => '<button type="button" class="chip' + (homeGenre === g ? ' active' : '') + '" data-action="home-genre" data-id="' + g + '">' + (g === 'all' ? 'Tất cả giai điệu' : escapeHTML(g)) + '</button>').join('')
      + '<button type="button" class="chip" data-view="artists">🎤 Nghệ sĩ nổi bật</button>'
      + '<button type="button" class="chip" data-view="chart">🔥 Top 100 VN</button>'
      + '</div>';

    const discoverSlice = [];
    if (discoverTracks.length) {
      for (let i = 0; i < Math.min(8, discoverTracks.length); i++) {
        discoverSlice.push(discoverTracks[(discoverOffset + i) % discoverTracks.length]);
      }
    }
    const discoverSection = discoverSlice.length
      ? '<section class="section">' + sectionHead('Khám phá bài hát mới', 'Tuyển chọn hit V-Pop, Ballad, Indie & Quốc tế (' + discoverTracks.length + ' bài phát thẳng 0 quảng cáo).', '<div style="display:flex;gap:12px;align-items:center"><button class="text-button" data-action="shuffle-discover">Đổi gợi ý ↻</button><button class="text-button" data-view="discover-new">Xem tất cả →</button></div>') + trackRows(discoverSlice, '') + '</section>'
      : '';
    const soraSection = soraTracks.length
      ? '<section class="section">' + sectionHead('JessicaAI Mixes', 'Tuyển tập thịnh hành độc quyền tại JessicaAI Store (' + soraTracks.length + ' bài · không quảng cáo).', '<button class="text-button" data-view="sora-mixes">Xem cả ' + soraTracks.length + ' bài →</button>') + trackRows(soraTracks.slice(0, 6), '') + '</section>'
      : '';

    markup = '<section class="hero">'
      + '<img class="hero-mascot" src="assets/jessica.webp" alt="Jessica tóc hồng và tai mèo">'
      + '<div class="hero-copy">'
      + '<span class="eyebrow">' + svg('crown') + ' JESSICAAI STORE</span>'
      + '<h1>Jessica <br><em>After Dark.</em></h1>'
      + '<p>Âm nhạc chuẩn studio, không quảng cáo — dành riêng cho bạn.</p>'
      + '<div class="hero-actions">'
      + '<button class="primary" data-action="collection" data-id="night">' + svg('play') + ' Nghe ngay</button>'
      + '<button class="outline" data-view="now">' + svg('play-circle') + ' Now Playing</button>'
      + '<button class="outline" data-view="settings">' + svg('palette') + ' Giao diện</button>'
      + '</div></div>'
      + '<button class="companion" data-action="greet" aria-label="Chào mascot Jessica" title="Chào Jessica!" aria-describedby="companion-caption"><span class="companion-sprite" aria-hidden="true"></span></button>'
      + '<span id="companion-caption" class="companion-caption" role="status"></span>'
      + '</section>'
      + chips
      + '<section class="section">' + sectionHead('Jessica tuyển chọn', 'Playlist theo tâm trạng được tuyển chọn riêng cho bạn.') + '<div class="cards">' + collections.map(collectionCard).join('') + '</div></section>'
      + '<section class="section">' + sectionHead('Nghệ sĩ nổi bật', 'Mở trang nghệ sĩ để nghe full bài hát, album và theo dõi (' + directoryArtists.length + ' nghệ sĩ).', '<button class="text-button" data-view="artists">Xem tất cả nghệ sĩ →</button>') + '<div class="artists-grid">' + getHomeFeaturedArtists(16).map(artistCard).join('') + '</div></section>'
      + discoverSection
      + '<section class="section">' + sectionHead('Giai điệu hôm nay', homeGenre === 'all' ? 'Các bản nhạc độc quyền từ Jessica Studio (hỗ trợ đầy đủ EQ 5 dải).' : 'Thể loại: ' + escapeHTML(homeGenre), '<button class="text-button" data-view="search">Tìm nhạc toàn cầu →</button>') + trackRows(filteredTracks, '') + '</section>'
      + soraSection
      + '<section class="section">' + sectionHead('Top 100 Việt Nam', 'Phát file nhạc thuần không quảng cáo · ' + chartDate, '<button class="text-button" data-view="chart">Xem cả 100 bài →</button>') + chartRows(chartTracks.slice(0, 5)) + '</section>';
  } else if (view === 'chart') {
    const cachedCount = chartTracks.filter(t => isTrackReadyOffline(t.id)).length;
    const likedCount = chartTracks.filter(t => liked.has(t.id)).length;
    const filterTabs = [
      {id: 'all', label: 'Tất cả', count: chartTracks.length},
      {id: 'cached', label: 'Đã lưu Offline', count: cachedCount},
      {id: 'liked', label: 'Yêu thích', count: likedCount}
    ];
    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">Top 100 Việt Nam</h1><p class="view-copy">Phát tức thì qua Instant Engine · ' + chartDate + '</p></div>'
      + '<div class="view-actions">'
      + '<button class="outline" data-action="cache-chart-all">' + svg('download') + ' Tải cả 100 bài</button>'
      + '<button class="primary" data-action="chart-start">' + svg('play') + ' Nghe liên tục</button>'
      + '</div></div>'
      + '<div class="chart-controls">'
      + '<div class="chip-bar">' + filterTabs.map(tab => '<button type="button" class="chip' + (chartFilter === tab.id ? ' active' : '') + '" data-action="chart-filter" data-id="' + tab.id + '">' + tab.label + '<span class="chip-count">' + tab.count + '</span></button>').join('') + '</div>'
      + '<input type="search" id="chart-filter" class="chart-filter-input" placeholder="Lọc nhanh trong Top 100..." value="' + escapeHTML(chartQuery) + '" aria-label="Lọc Top 100">'
      + '</div><div id="chart-list-container"></div>';
  } else if (view === 'artists') {
    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">Artists</h1><p class="view-copy">Theo dõi nghệ sĩ và phát toàn bộ danh mục bài hát &amp; album.</p></div>'
      + '<input type="search" id="artist-filter" class="chart-filter-input" placeholder="Tìm nghệ sĩ bất kỳ..." value="' + escapeHTML(artistSearchQuery) + '" aria-label="Tìm nghệ sĩ">'
      + '</div><div id="artists-list-container"></div>';
  } else if (view.startsWith('artist:')) {
    const a = activeArtistState;
    const following = followedArtists.has(a.name);
    const playIds = a.tracks.map(t => t.id);
    markup = '<section class="artist-hero">'
      + '<div class="artist-hero-bg" style="background-image:url(\'' + escapeHTML(a.avatar) + '\')"></div>'
      + '<img class="artist-hero-avatar" src="' + escapeHTML(a.avatar) + '" alt="' + escapeHTML(a.name) + '">'
      + '<div class="artist-hero-info">'
      + '<span class="artist-hero-badge">' + svg('verified') + ' VERIFIED ARTIST</span>'
      + '<h1>' + escapeHTML(a.name) + '</h1>'
      + '<p>' + escapeHTML(a.genre) + ' · ' + a.tracks.length + ' bài hát' + (a.albums.length ? ' · ' + a.albums.length + ' album' : '') + '</p>'
      + '<div class="artist-hero-actions">'
      + (playIds.length ? '<button class="primary" data-action="play-artist-all">' + svg('play') + ' Phát tất cả</button>' : '')
      + (playIds.length > 1 ? '<button class="outline" data-action="shuffle-artist-all">' + svg('shuffle') + ' Trộn bài</button>' : '')
      + (playIds.length ? '<button class="outline" data-action="cache-artist-all">' + svg('download') + ' Tải tất cả</button>' : '')
      + '<button class="outline' + (following ? ' active' : '') + '" data-action="follow-artist" data-id="' + escapeHTML(a.name) + '">' + (following ? '✓ Đang theo dõi' : '+ Theo dõi') + '</button>'
      + '</div></div></section>';
    if (a.loading) markup += '<div class="loading-banner" style="margin-bottom:16px"><span class="spinner"></span><span>Đang tải toàn bộ bài hát và album của ' + escapeHTML(a.name) + '…</span></div>';
    markup += '<section class="section" style="margin-top:0">' + sectionHead('Bài hát phổ biến', '') + trackRows(a.tracks, 'Chưa có bài hát.') + '</section>';
    if (a.albums.length) {
      markup += '<section class="section">' + sectionHead('Albums & Singles', 'Bấm để phát') + '<div class="albums-grid">' + a.albums.map((alb, idx) =>
        '<button type="button" class="album-card" data-action="play-artist-album" data-id="' + idx + '">'
        + '<img src="' + escapeHTML(alb.artwork) + '" alt="" loading="lazy">'
        + '<strong>' + escapeHTML(alb.title) + '</strong><small>' + escapeHTML([alb.year, alb.tracks.length + ' bài'].filter(Boolean).join(' · ')) + '</small></button>'
      ).join('') + '</div></section>';
    }
  } else if (view === 'search') {
    const raw = search.value.trim();
    const query = normalize(raw);
    const results = tracks.filter(t => normalize(t.title + ' ' + t.artist + ' ' + t.genre).includes(query));
    const discoverResults = discoverTracks.filter(t => normalize(t.title + ' ' + t.artist).includes(query));
    const artistPackResults = artistPackTracks.filter(t => normalize(t.title + ' ' + t.artist).includes(query));
    const soraResults = soraTracks.filter(t => normalize(t.title + ' ' + t.artist).includes(query));
    const chartResults = chartTracks.filter(t => normalize(t.title + ' ' + t.artist).includes(query));
    const localArtists = query ? directoryArtists.filter(a => normalize(a.name).includes(query)).slice(0, 6) : [];
    const combinedArtists = [...localArtists];
    const seen = new Set(combinedArtists.map(a => a.key));
    onlineSearchState.artists.forEach(a => { if (!seen.has(a.key)) { seen.add(a.key); combinedArtists.push(a); } });

    markup = '<div class="view-head"><div><h1 class="view-title">Search</h1><p class="view-copy">' + (raw ? 'Kết quả cho “' + escapeHTML(raw) + '”' : 'Tìm bất kỳ bài hát, nghệ sĩ hay album nào trên thế giới.') + '</p></div></div>';
    if (onlineSearchState.loading) markup += '<div class="loading-banner"><span class="spinner"></span><span>Đang tìm kiếm trực tuyến…</span></div>';
    if (combinedArtists.length) markup += '<section class="section">' + sectionHead('Artists', '') + '<div class="artists-grid">' + combinedArtists.slice(0, 6).map(artistCard).join('') + '</div></section>';
    if (artistPackResults.length) markup += '<section class="section">' + sectionHead('Thư viện Nghệ sĩ · Full Audio', '') + trackRows(artistPackResults.slice(0, 20), '') + '</section>';
    if (discoverResults.length) markup += '<section class="section">' + sectionHead('Khám phá bài hát mới', '') + trackRows(discoverResults.slice(0, 20), '') + '</section>';
    if (soraResults.length) markup += '<section class="section">' + sectionHead('JessicaAI Mixes', '') + trackRows(soraResults, '') + '</section>';
    if (onlineSearchState.tracks.length) markup += '<section class="section">' + sectionHead('Bài hát trực tuyến', '') + trackRows(onlineSearchState.tracks, '') + '</section>';
    if (chartResults.length) markup += '<section class="section">' + sectionHead('Top 100 Việt Nam', '') + chartRows(chartResults) + '</section>';
    if (results.length) markup += '<section class="section">' + sectionHead('Jessica Studio', '') + trackRows(results) + '</section>';
    if (!onlineSearchState.loading && !results.length && !artistPackResults.length && !discoverResults.length && !soraResults.length && !chartResults.length && !onlineSearchState.tracks.length && !combinedArtists.length) {
      markup += '<div class="empty">Không tìm thấy kết quả phù hợp.</div>';
    }
  } else if (view === 'library') {
    markup = '<div class="view-head"><h1 class="view-title">Playlists</h1><button class="primary" data-action="create">' + svg('plus') + ' Tạo playlist</button></div>'
      + '<div class="library-grid">'
      + '<button class="side-item" data-view="liked"><span class="side-art loved">' + svg('heartfill') + '</span><span><strong>Liked Songs</strong><small>' + liked.size + ' bài hát</small></span></button>'
      + collections.map(c => '<button class="side-item" data-view="' + c.id + '"><span class="side-art">' + svg('note') + '</span><span><strong>' + escapeHTML(c.title) + '</strong><small>' + escapeHTML(c.note) + '</small></span></button>').join('')
      + playlists.map(p => '<button class="side-item" data-view="' + escapeHTML(p.id) + '"><span class="side-art">' + svg('playlist') + '</span><span><strong>' + escapeHTML(p.title) + '</strong><small>' + p.tracks.length + ' bài hát</small></span></button>').join('')
      + '</div>';
  } else if (view === 'recent') {
    const items = getTracks(recent);
    markup = '<div class="view-head"><div><h1 class="view-title">Nghe gần đây</h1><p class="view-copy">' + items.length + ' bài hát bạn vừa mở</p></div>'
      + (items.length ? '<button class="primary" data-action="play-recent">' + svg('play') + ' Phát lại</button>' : '')
      + '</div>' + trackRows(items, 'Các bài hát bạn vừa phát sẽ hiện tại đây.');
  } else if (view === 'downloads') {
    const cachedTracks = [...trackRegistry.values()].filter(t => !trackById.has(t.id) && serverCachedMp3.has(sanitizeTrackId(t.id)));
    markup = '<div class="view-head"><div><h1 class="view-title">Downloads &amp; Offline</h1><p class="view-copy">' + (cachedTracks.length + tracks.length) + ' bài sẵn sàng phát 0ms không cần chờ</p></div>'
      + '<div class="view-actions">'
      + '<button class="outline" data-action="cache-chart-all">' + svg('download') + ' Tải thêm Top 100</button>'
      + (cachedTracks.length ? '<button class="primary" data-action="play-cached-all">' + svg('play') + ' Phát tất cả Offline</button>' : '')
      + '</div></div>'
      + '<section class="section" style="margin-top:0">' + sectionHead('Nhạc đã tải về bộ nhớ đệm', 'Lưu tại D:\\Mystudio\\assets\\audio\\cache\\') + trackRows(cachedTracks, 'Chưa có bài Top 100 nào được tải offline. Bấm “Tải thêm Top 100” hoặc phát bất kỳ bài nào để tự động lưu.') + '</section>'
      + '<section class="section">' + sectionHead('Jessica Studio (Có sẵn trong App)', '6 bản nhạc độc quyền') + trackRows(tracks, '') + '</section>';
  } else if (view === 'local-files') {
    const savedIds = [...localMedia.entries()].filter(([, e]) => e?.audio || e?.lyrics).map(([id]) => id);
    const savedTracks = getTracks(savedIds);
    markup = '<div class="view-head"><div><h1 class="view-title">Local Tracks</h1><p class="view-copy">' + savedTracks.length + ' bài có tệp audio/LRC lưu trong trình duyệt</p></div>'
      + (getLocalAudioIds().length ? '<button class="primary" data-action="play-local-all">' + svg('play') + ' Phát tất cả</button>' : '')
      + '</div>' + trackRows(savedTracks, 'Mở nút Nguồn phát trên bất kỳ bài nào để tự tải tệp MP3/M4A và lời .lrc từ máy.');
  } else if (view === 'discover-new') {
    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">Khám phá bài hát mới</h1><p class="view-copy">' + discoverTracks.length + ' bản hit V-Pop, Indie, Ballad &amp; Quốc tế · Phát file nhạc thuần không quảng cáo</p></div>'
      + '<div class="view-actions"><button class="primary" data-action="play-discover-all">' + svg('play') + ' Phát tất cả</button></div>'
      + '</div>' + trackRows(discoverTracks, 'Chưa có bài hát.');
  } else if (view === 'sora-mixes') {
    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">JessicaAI Mixes</h1><p class="view-copy">' + soraTracks.length + ' bài hát thịnh hành tuyển chọn tại JessicaAI Store · Phát file nhạc thuần không quảng cáo</p></div>'
      + '<div class="view-actions"><button class="primary" data-action="play-sora-all">' + svg('play') + ' Phát tất cả</button></div>'
      + '</div>' + trackRows(soraTracks, 'Chưa có bài hát.');
  } else if (view === 'ytmusic') {
    const YTM = window.JessicaYTMusic;
    const sum = YTM ? YTM.getSummary() : { signedIn: false, totalTracks: 0, likedCount: 0, playlistCount: 0, artistCount: 0 };
    const st = YTM ? YTM.getState() : { likedTracks: [], playlists: [], artists: [] };
    const allYtm = YTM ? YTM.getAllTracks() : [];
    const acc = sum.account || {};
    const batchPct = ytmBatchState.total ? Math.round((ytmBatchState.done / ytmBatchState.total) * 100) : 0;

    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">YouTube Music</h1><p class="view-copy">Đồng bộ tài khoản YouTube Music, Playlist cá nhân &amp; tải toàn bộ nhạc không quảng cáo về máy</p></div>'
      + '<div class="view-actions">'
      + (sum.signedIn ? '<button class="outline" data-action="open-ytm-modal">Thêm Playlist / Tài khoản</button><button class="outline danger-btn" data-action="ytm-signout">Đăng xuất</button>' : '<button class="primary" data-action="open-ytm-modal">Đăng nhập YouTube Music</button>')
      + '</div></div>';

    if (sum.signedIn) {
      markup += '<section class="ytm-account-banner">'
        + '<div class="ytm-account-meta">'
        + (acc.avatar ? '<img class="ytm-account-avatar" src="' + escapeHTML(acc.avatar) + '" alt="">' : '<span class="ytm-logo-badge" style="width:52px;height:52px;font-size:20px">▶</span>')
        + '<div><strong style="font-size:18px;display:block">' + escapeHTML(acc.name || 'YouTube Music') + '</strong>'
        + '<small style="color:var(--muted)">' + escapeHTML(acc.email || 'Đã kết nối') + ' · ' + sum.totalTracks + ' bài hát · ' + sum.playlistCount + ' playlist</small></div></div>'
        + '<div class="view-actions">'
        + (allYtm.length ? '<button class="primary" data-action="ytm-play-all">' + svg('play') + ' Phát tất cả</button>' : '')
        + (allYtm.length && !sum.batchRunning ? '<button class="outline" data-action="ytm-download-all">' + svg('download') + ' Tải toàn bộ nhạc (' + allYtm.length + ')</button>' : '')
        + (acc.cookie || acc.token ? '<button class="outline" data-action="ytm-resync">Đồng bộ lại ↻</button>' : '')
        + (sum.batchRunning ? '<button class="outline danger-btn" data-action="ytm-cancel-download">Dừng tải</button>' : '')
        + '</div></section>';

      if (sum.batchRunning || ytmBatchState.total > 0) {
        markup += '<div class="ytm-batch-box">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;font-size:13px">'
          + '<strong>' + escapeHTML(ytmBatchState.label || 'Sẵn sàng tải') + '</strong>'
          + '<span>' + ytmBatchState.done + '/' + ytmBatchState.total + ' (' + batchPct + '%)</span></div>'
          + '<div class="ytm-batch-progress-track"><div class="ytm-batch-progress-fill" style="width:' + batchPct + '%"></div></div>'
          + '</div>';
      }

      if (st.playlists.length) {
        markup += '<section class="section">' + sectionHead('Playlist YouTube Music (' + st.playlists.length + ')', '')
          + '<div class="ytm-pl-grid">'
          + st.playlists.map(pl => '<button type="button" class="ytm-pl-card" data-action="ytm-play-playlist" data-id="' + escapeHTML(pl.id) + '">'
            + (pl.thumbnail ? '<img src="' + escapeHTML(pl.thumbnail) + '" alt="">' : '')
            + '<strong>' + escapeHTML(pl.title) + '</strong>'
            + '<small style="color:var(--muted)">' + (pl.tracks?.length || 0) + ' bài hát · Bấm để phát</small>'
            + '</button>').join('')
          + '</div></section>';
      }

      if (st.likedTracks.length) {
        markup += '<section class="section">' + sectionHead('Liked Songs từ YouTube Music (' + st.likedTracks.length + ')', '')
          + trackRows(st.likedTracks, 'Chưa có bài hát.') + '</section>';
      } else if (allYtm.length) {
        markup += '<section class="section">' + sectionHead('Toàn bộ bài hát đã đồng bộ (' + allYtm.length + ')', '')
          + trackRows(allYtm, 'Chưa có bài hát.') + '</section>';
      }

      if (st.artists.length) {
        markup += '<section class="section">' + sectionHead('Nghệ sĩ bạn theo dõi trên YouTube Music', '')
          + '<div class="artists-grid">'
          + st.artists.slice(0, 16).map(a => artistCard({ name: a.name, key: normalize(a.name), avatar: a.avatar || 'assets/icon-192.png', verified: true, chartCount: 0, bestRank: 999 })).join('')
          + '</div></section>';
      }
    } else {
      markup += '<div class="empty" style="padding:36px 24px">'
        + '<p style="margin-bottom:14px">Bạn chưa đăng nhập YouTube Music. Kết nối tài khoản Google / YouTube Music hoặc dán link Playlist để đồng bộ và tải toàn bộ nhạc về máy!</p>'
        + '<button type="button" class="primary" data-action="open-ytm-modal">Đăng nhập YouTube Music ngay</button>'
        + '</div>';
    }
  } else if (view === 'settings') {
    const cloudCount = Object.keys(CloudAudio?.files || {}).length + tracks.length;
    markup = window.JessicaThemeStudio ? window.JessicaThemeStudio.renderSettingsView(cloudCount) : '<div class="empty">Multi-Theme Studio đang tải…</div>';
  } else if (view === 'stats') {
    const offlineCount = [...trackRegistry.values()].filter(t => isTrackReadyOffline(t.id)).length;
    markup = '<div class="view-head"><div><h1 class="view-title">Thống kê</h1><p class="view-copy">Tổng quan thư viện âm nhạc Jessica Music của bạn</p></div></div>'
      + '<div class="stats-grid">'
      + '<div class="stat-card"><small>Bài đã sẵn sàng Offline</small><strong>' + offlineCount + '</strong><span>Phát tức thì 0ms</span></div>'
      + '<div class="stat-card"><small>Bài hát yêu thích</small><strong>' + liked.size + '</strong><span>Liked Songs</span></div>'
      + '<div class="stat-card"><small>Nghệ sĩ đang theo dõi</small><strong>' + followedArtists.size + '</strong><span>JessicaAI Music</span></div>'
      + '<div class="stat-card"><small>Playlist của bạn</small><strong>' + (playlists.length + collections.length) + '</strong><span>Gồm ' + playlists.length + ' tự tạo</span></div>'
      + '</div>'
      + '<section class="section">' + sectionHead('Nghệ sĩ bạn theo dõi', '') + '<div class="artists-grid">'
      + [...followedArtists].map(name => artistDirectoryByKey.get(normalize(name)) || {name, key: normalize(name), avatar: 'assets/icon-192.png', verified: true}).map(artistCard).join('')
      + '</div></section>';
  } else {
    const isCustom = playlists.includes(item);
    const rawIds = view === 'liked' ? [...liked] : (item?.tracks || []);
    const allItems = getTracks(rawIds);
    const leadTrack = allItems[0];
    const heroArt = view === 'liked'
      ? '<div class="playlist-hero-art loved">' + svg('heartfill') + '</div>'
      : leadTrack ? '<div class="playlist-hero-art">' + cover(leadTrack) + '</div>' : '<div class="playlist-hero-art">' + svg('note') + '</div>';

    markup = '<section class="playlist-hero">'
      + heroArt
      + '<div class="playlist-hero-info">'
      + '<span class="playlist-tag">' + (view === 'liked' ? 'LIKED SONGS' : isCustom ? 'PLAYLIST' : 'COLLECTION') + '</span>'
      + '<h1>' + escapeHTML(title) + '</h1>'
      + '<p>' + allItems.length + ' bài hát' + (item?.note ? ' · ' + escapeHTML(item.note) : '') + '</p>'
      + '<div class="playlist-hero-actions">'
      + (allItems.length ? '<button class="primary" data-action="collection" data-id="' + view + '">' + svg('play') + ' Phát tất cả</button>' : '')
      + (allItems.length > 1 ? '<button class="outline" data-action="collection-shuffle" data-id="' + view + '">' + svg('shuffle') + ' Trộn bài</button>' : '')
      + (allItems.some(t => !trackById.has(t.id)) ? '<button class="outline" data-action="cache-collection" data-id="' + view + '">' + svg('download') + ' Tải tất cả</button>' : '')
      + (isCustom ? '<button class="outline" data-action="edit" data-id="' + item.id + '">Đổi tên</button>' : '')
      + (isCustom ? '<button class="outline danger-btn" data-action="delete-playlist" data-id="' + item.id + '">' + svg('trash') + ' Xóa</button>' : '')
      + '</div></div></section>'
      + trackRows(allItems, view === 'liked' ? 'Bấm biểu tượng trái tim trên bất kỳ bài hát nào để lưu vào đây.' : 'Dùng nút + bên cạnh bài hát để thêm vào playlist.', isCustom ? item.id : '');
  }

  contentEl.innerHTML = markup;

  if (view === 'now') {
    renderNowStageNextPill();
    loadLyricsForTrack(current.id);
    drawVisualizerFrame();
  } else if (view === 'discover-new') {
    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">Khám phá bài hát mới</h1><p class="view-copy">' + discoverTracks.length + ' bản hit V-Pop, Indie, Ballad &amp; Quốc tế · Phát file nhạc thuần không quảng cáo</p></div>'
      + '<div class="view-actions"><button class="primary" data-action="play-discover-all">' + svg('play') + ' Phát tất cả</button></div>'
      + '</div>' + trackRows(discoverTracks, 'Chưa có bài hát.');
  } else if (view === 'sora-mixes') {
    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">JessicaAI Mixes</h1><p class="view-copy">' + soraTracks.length + ' bài hát thịnh hành tuyển chọn tại JessicaAI Store · Phát file nhạc thuần không quảng cáo</p></div>'
      + '<div class="view-actions"><button class="primary" data-action="play-sora-all">' + svg('play') + ' Phát tất cả</button></div>'
      + '</div>' + trackRows(soraTracks, 'Chưa có bài hát.');
  } else if (view === 'ytmusic') {
    const YTM = window.JessicaYTMusic;
    const sum = YTM ? YTM.getSummary() : { signedIn: false, totalTracks: 0, likedCount: 0, playlistCount: 0, artistCount: 0 };
    const st = YTM ? YTM.getState() : { likedTracks: [], playlists: [], artists: [] };
    const allYtm = YTM ? YTM.getAllTracks() : [];
    const acc = sum.account || {};
    const batchPct = ytmBatchState.total ? Math.round((ytmBatchState.done / ytmBatchState.total) * 100) : 0;

    markup = '<div class="view-head">'
      + '<div><h1 class="view-title">YouTube Music</h1><p class="view-copy">Đồng bộ tài khoản YouTube Music, Playlist cá nhân &amp; tải toàn bộ nhạc không quảng cáo về máy</p></div>'
      + '<div class="view-actions">'
      + (sum.signedIn ? '<button class="outline" data-action="open-ytm-modal">Thêm Playlist / Tài khoản</button><button class="outline danger-btn" data-action="ytm-signout">Đăng xuất</button>' : '<button class="primary" data-action="open-ytm-modal">Đăng nhập YouTube Music</button>')
      + '</div></div>';

    if (sum.signedIn) {
      markup += '<section class="ytm-account-banner">'
        + '<div class="ytm-account-meta">'
        + (acc.avatar ? '<img class="ytm-account-avatar" src="' + escapeHTML(acc.avatar) + '" alt="">' : '<span class="ytm-logo-badge" style="width:52px;height:52px;font-size:20px">▶</span>')
        + '<div><strong style="font-size:18px;display:block">' + escapeHTML(acc.name || 'YouTube Music') + '</strong>'
        + '<small style="color:var(--muted)">' + escapeHTML(acc.email || 'Đã kết nối') + ' · ' + sum.totalTracks + ' bài hát · ' + sum.playlistCount + ' playlist</small></div></div>'
        + '<div class="view-actions">'
        + (allYtm.length ? '<button class="primary" data-action="ytm-play-all">' + svg('play') + ' Phát tất cả</button>' : '')
        + (allYtm.length && !sum.batchRunning ? '<button class="outline" data-action="ytm-download-all">' + svg('download') + ' Tải toàn bộ nhạc (' + allYtm.length + ')</button>' : '')
        + (acc.cookie || acc.token ? '<button class="outline" data-action="ytm-resync">Đồng bộ lại ↻</button>' : '')
        + (sum.batchRunning ? '<button class="outline danger-btn" data-action="ytm-cancel-download">Dừng tải</button>' : '')
        + '</div></section>';

      if (sum.batchRunning || ytmBatchState.total > 0) {
        markup += '<div class="ytm-batch-box">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;font-size:13px">'
          + '<strong>' + escapeHTML(ytmBatchState.label || 'Sẵn sàng tải') + '</strong>'
          + '<span>' + ytmBatchState.done + '/' + ytmBatchState.total + ' (' + batchPct + '%)</span></div>'
          + '<div class="ytm-batch-progress-track"><div class="ytm-batch-progress-fill" style="width:' + batchPct + '%"></div></div>'
          + '</div>';
      }

      if (st.playlists.length) {
        markup += '<section class="section">' + sectionHead('Playlist YouTube Music (' + st.playlists.length + ')', '')
          + '<div class="ytm-pl-grid">'
          + st.playlists.map(pl => '<button type="button" class="ytm-pl-card" data-action="ytm-play-playlist" data-id="' + escapeHTML(pl.id) + '">'
            + (pl.thumbnail ? '<img src="' + escapeHTML(pl.thumbnail) + '" alt="">' : '')
            + '<strong>' + escapeHTML(pl.title) + '</strong>'
            + '<small style="color:var(--muted)">' + (pl.tracks?.length || 0) + ' bài hát · Bấm để phát</small>'
            + '</button>').join('')
          + '</div></section>';
      }

      if (st.likedTracks.length) {
        markup += '<section class="section">' + sectionHead('Liked Songs từ YouTube Music (' + st.likedTracks.length + ')', '')
          + trackRows(st.likedTracks, 'Chưa có bài hát.') + '</section>';
      } else if (allYtm.length) {
        markup += '<section class="section">' + sectionHead('Toàn bộ bài hát đã đồng bộ (' + allYtm.length + ')', '')
          + trackRows(allYtm, 'Chưa có bài hát.') + '</section>';
      }

      if (st.artists.length) {
        markup += '<section class="section">' + sectionHead('Nghệ sĩ bạn theo dõi trên YouTube Music', '')
          + '<div class="artists-grid">'
          + st.artists.slice(0, 16).map(a => artistCard({ name: a.name, key: normalize(a.name), avatar: a.avatar || 'assets/icon-192.png', verified: true, chartCount: 0, bestRank: 999 })).join('')
          + '</div></section>';
      }
    } else {
      markup += '<div class="empty" style="padding:36px 24px">'
        + '<p style="margin-bottom:14px">Bạn chưa đăng nhập YouTube Music. Kết nối tài khoản Google / YouTube Music hoặc dán link Playlist để đồng bộ và tải toàn bộ nhạc về máy!</p>'
        + '<button type="button" class="primary" data-action="open-ytm-modal">Đăng nhập YouTube Music ngay</button>'
        + '</div>';
    }
  } else if (view === 'settings') {
    window.JessicaThemeStudio?.mountSettingsView();
  } else if (view === 'chart') {
    renderChartListOnly();
    $('#chart-filter')?.addEventListener('input', e => { chartQuery = e.target.value; renderChartListOnly(); });
  } else if (view === 'artists') {
    renderArtistsListOnly();
    $('#artist-filter')?.addEventListener('input', e => {
      artistSearchQuery = e.target.value;
      renderArtistsListOnly();
      clearTimeout(artistSearchDebounce);
      const q = artistSearchQuery.trim();
      if (q.length >= 2) {
        artistSearchDebounce = setTimeout(async () => {
          artistDirectoryOnline = await Spotube.searchOnlineArtists(q, 8);
          if (view === 'artists') renderArtistsListOnly();
        }, 350);
      } else artistDirectoryOnline = [];
    });
  }
}

function go(next, pushHistory = true) {
  if (next !== 'search') search.value = '';
  if (view !== next) {
    $('#main')?.scrollTo({top: 0, behavior: 'smooth'});
    window.scrollTo({top: 0, behavior: 'smooth'});
  }
  view = next;
  if (pushHistory && historyStack[historyPos] !== next) {
    historyStack = historyStack.slice(0, historyPos + 1);
    historyStack.push(next);
    historyPos = historyStack.length - 1;
  }
  renderSidebar();
  renderContent();
  if (next === 'search') search.focus();
}

async function openArtistProfile(artistName, artistId = '') {
  const cleanName = String(artistName || '').trim();
  if (!cleanName) return;
  const key = normalize(cleanName);
  const dirEntry = artistDirectoryByKey.get(key);
  const hasArtistMatch = (artistField, targetKey) => {
    const parts = Spotube.splitArtists(artistField || '').map(normalize);
    if (parts.includes(targetKey)) return true;
    return targetKey.length >= 4 && normalize(artistField).includes(targetKey);
  };
  const localChartTracks = [...chartTracks, ...soraTracks, ...discoverTracks, ...artistPackTracks].filter(t => hasArtistMatch(t.artist, key));
  const localStudioTracks = tracks.filter(t => hasArtistMatch(t.artist, key));

  activeArtistState = {
    name: dirEntry?.name || cleanName,
    artistId: artistId || dirEntry?.artistId || '',
    loading: cleanName !== 'Jessica Studio',
    tracks: [...localStudioTracks, ...localChartTracks],
    albums: [],
    avatar: dirEntry?.avatar || localChartTracks[0]?.artworkLarge || 'assets/icon-192.png',
    genre: dirEntry?.genre || 'Nghệ sĩ Jessica Music'
  };

  go('artist:' + activeArtistState.name);
  if (cleanName === 'Jessica Studio') return;

  const catalog = await Spotube.fetchArtistCatalog(activeArtistState.name, activeArtistState.artistId);
  if (view !== 'artist:' + activeArtistState.name) return;

  catalog.tracks.forEach(registerTrack);
  const existingTitles = new Set(activeArtistState.tracks.map(t => normalize(Spotube.cleanTitle(t.title))));
  const merged = [...activeArtistState.tracks];
  for (const ot of catalog.tracks) {
    const tk = normalize(Spotube.cleanTitle(ot.title));
    if (!existingTitles.has(tk)) { existingTitles.add(tk); merged.push(ot); }
  }

  activeArtistState = {
    ...activeArtistState,
    loading: false,
    tracks: merged,
    albums: catalog.albums,
    avatar: catalog.avatar || activeArtistState.avatar,
    genre: catalog.genre || activeArtistState.genre,
    artistId: catalog.artistId || activeArtistState.artistId
  };
  renderContent();
}

function triggerOnlineSearch(rawQuery) {
  const q = rawQuery.trim();
  clearTimeout(searchDebounce);
  if (q.length < 2) {
    onlineSearchState = {query: q, loading: false, tracks: [], artists: []};
    if (view === 'search') renderContent();
    return;
  }
  onlineSearchState = {query: q, loading: true, tracks: [], artists: []};
  if (view === 'search') renderContent();
  searchDebounce = setTimeout(async () => {
    const [onlineTracks, onlineArtists] = await Promise.all([
      Spotube.searchOnlineTracks(q, 24),
      Spotube.searchOnlineArtists(q, 6)
    ]);
    onlineTracks.forEach(registerTrack);
    if (search.value.trim() !== q) return;
    onlineSearchState = {query: q, loading: false, tracks: onlineTracks, artists: onlineArtists};
    if (view === 'search') renderContent();
  }, 350);
}

function renderQueue() {
  const items = getTracks(queue.slice(queueIndex + 1));
  $('#queue-count').textContent = items.length + ' bài';
  $('#now-track').innerHTML = '<div class="drawer-now-card">' + cover(current) + meta(current, 'queue-meta', true) + likeButton(current.id) + '</div>';
  $('#queue-items').innerHTML = items.length
    ? items.map((track, idx) =>
        '<div class="queue-item">'
        + '<button class="queue-row" data-action="queued" data-id="' + escapeHTML(track.id) + '">'
        + cover(track) + meta(track) + '<span class="track-length">' + (track.seconds ? time(track.seconds) : '•') + '</span></button>'
        + button('queue-remove', 'close', 'Bỏ khỏi hàng đợi', String(queueIndex + 1 + idx), 'queue-remove')
        + '</div>'
      ).join('')
    : '<p class="queue-empty">Bạn đã đến cuối hàng đợi.</p>';
  updateEngineStatusPill();
  if (view === 'now') renderNowStageNextPill();
}

function renderCurrent() {
  $('#player-track').innerHTML = '<button type="button" class="player-cover-trigger" data-view="now" aria-label="Mở Now Playing">' + cover(current) + '</button>'
    + meta(current, 'player-meta', true) + likeButton(current.id);
  document.querySelectorAll('[data-track]').forEach(row => row.classList.toggle('current', row.dataset.track === current.id));
  renderQueue();
  if (view === 'now') renderContent();
  syncTime();
  updateMediaSession();
}

function updateMediaSession() {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.title,
      artist: current.artist,
      album: current.album || 'Jessica Music — JessicaAI Store',
      artwork: current.artwork ? [{src: current.artworkLarge || current.artwork, sizes: '512x512', type: 'image/jpeg'}] : [{src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png'}]
    });
    navigator.mediaSession.setActionHandler('play', () => { if (audio.paused) togglePlayPause(); });
    navigator.mediaSession.setActionHandler('pause', () => { if (!audio.paused || ytPlaying) togglePlayPause(); });
    navigator.mediaSession.setActionHandler('previoustrack', () => move(-1));
    navigator.mediaSession.setActionHandler('nexttrack', () => move(1));
    navigator.mediaSession.setActionHandler('seekto', details => {
      if (details && Number.isFinite(details.seekTime)) seekToTime(details.seekTime);
    });
  } catch {}
}

function syncTransport() {
  const active = isPlaying();
  document.body.classList.toggle('is-playing', active);
  document.querySelectorAll('.main-play').forEach(node => {
    node.innerHTML = svg(active ? 'pause' : 'play');
    node.setAttribute('aria-label', active ? 'Tạm dừng' : 'Phát');
  });
  if (active && !visualizerRAF) drawVisualizerFrame();
  else if (!active) drawVisualizerFrame();
}

function setRange(range, value) {
  if (!range) return;
  range.value = value;
  range.style.setProperty('--fill', (100 * value / Number(range.max)) + '%');
}

function syncTime() {
  const now = getCurrentTime(), dur = getDuration();
  const ratio = dur > 0 ? Math.min(1000, (1000 * now) / dur) : 0;
  $('#elapsed').textContent = time(now);
  $('#duration').textContent = time(dur);
  setRange($('#seek'), ratio);
  highlightLyrics();
}

function updateQueue() {
  $('.app').classList.toggle('queue-closed', !queueOpen);
  document.querySelectorAll('[data-action="queue"]').forEach(n => n.setAttribute('aria-expanded', String(queueOpen)));
}

function toggleLike(id) {
  const active = liked.has(id);
  if (active) liked.delete(id); else liked.add(id);
  save();
  if (view === 'liked' || view === 'library' || view === 'stats' || (view === 'chart' && chartFilter === 'liked')) renderContent();
  document.querySelectorAll('[data-action="like"][data-id="' + CSS.escape(id) + '"]').forEach(node => {
    node.innerHTML = svg(active ? 'heart' : 'heartfill');
    node.classList.toggle('liked', !active);
    node.setAttribute('aria-pressed', String(!active));
  });
  toast(active ? 'Đã bỏ khỏi yêu thích' : 'Đã lưu vào Liked Songs');
}

function toggleFollowArtist(name) {
  const active = followedArtists.has(name);
  if (active) followedArtists.delete(name); else followedArtists.add(name);
  save();
  renderContent();
  toast(active ? `Đã bỏ theo dõi ${name}` : `Đang theo dõi ${name} ★`);
}

function showDialog(mode, id) {
  dialogMode = mode;
  selectedTrack = id;
  const item = collection(id);
  const names = {create: 'Tạo playlist mới', add: 'Lưu vào playlist', edit: 'Đổi tên playlist'};
  $('#dialog-title').textContent = names[mode];
  let fields = '';
  if (mode === 'add' && playlists.length) {
    fields += '<div class="dialog-list">' + playlists.map(e => '<label><input type="checkbox" name="destination" value="' + e.id + '"' + (e.tracks.includes(id) ? ' checked' : '') + '><span>' + escapeHTML(e.title) + '</span></label>').join('') + '</div>';
  }
  fields += '<input class="dialog-field" name="name" aria-label="Tên playlist" placeholder="' + (mode === 'add' && playlists.length ? 'Hoặc tạo playlist mới...' : 'Nhập tên playlist...') + '" maxlength="60"' + (mode === 'edit' ? attr('value', item.title) : '') + (mode !== 'add' || !playlists.length ? ' required' : '') + '>';
  $('#dialog-body').innerHTML = fields + '<div class="dialog-footer-actions"><button class="primary" type="submit">Lưu playlist</button></div>';
  dialog.showModal();
}

$('#playlist-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name').trim();
  if (!name && (dialogMode !== 'add' || !playlists.length)) return;
  if (dialogMode === 'edit') collection(selectedTrack).title = name;
  if (dialogMode === 'add') {
    const selected = new Set(data.getAll('destination'));
    playlists.forEach(item => {
      if (selected.has(item.id)) { if (!item.tracks.includes(selectedTrack)) item.tracks.push(selectedTrack); }
      else item.tracks = item.tracks.filter(id => id !== selectedTrack);
    });
  }
  let entry;
  if (name && dialogMode !== 'edit') {
    entry = {id: 'p-' + Date.now().toString(36), title: name, tracks: dialogMode === 'add' ? [selectedTrack] : []};
    playlists.push(entry);
  }
  save();
  dialog.close();
  go(dialogMode === 'create' ? entry.id : view);
  toast('Đã lưu playlist');
});

async function openMobileAppDialog() {
  const installSlot = $('#mobile-install-slot');
  const qrBox = $('#mobile-qr-box');
  const iosProfileLink = $('#ios-profile-link');
  const androidApkLink = $('#android-apk-link');
  const windowsDownload = $('#windows-download');
  iosProfileLink.hidden = true;
  androidApkLink.hidden = true;
  windowsDownload.hidden = true;
  if (isNativeMobileApp) {
    const count = serverCachedMp3.size + tracks.length;
    installSlot.innerHTML = '<p class="mobile-installed-badge">✓ Jessica Music Native App · Chế độ độc lập 5G / Wi-Fi / Offline</p>';
    qrBox.innerHTML = '<div class="qr-card"><strong style="font-size:14px">Nghe mọi lúc không cần máy tính</strong>'
      + '<small>Ứng dụng đang chạy độc lập trên điện thoại. Hiện có ' + count + ' bài hát sẵn sàng phát offline (gồm nhạc Studio và bài bạn đã tải về máy).</small></div>';
    if (!mobileDialog.open) mobileDialog.showModal();
    return;
  }
  if (deferredInstallPrompt) {
    installSlot.innerHTML = '<button type="button" class="primary mobile-install-btn" data-action="install-pwa">' + svg('download') + ' Cài Jessica Music vào màn hình chính</button>';
  } else if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
    installSlot.innerHTML = '<p class="mobile-installed-badge">✓ Đang chạy ở chế độ App toàn màn hình</p>';
  } else installSlot.innerHTML = '';

  qrBox.innerHTML = '<div class="loading-banner"><span class="spinner"></span><span>Đang lấy địa chỉ Wi-Fi LAN…</span></div>';
  if (!mobileDialog.open) mobileDialog.showModal();

  let lanUrl = '';
  await serverCheckPromise;
  if (spotubeServerBase) {
    const androidUrl = spotubeServerBase + '/JessicaMusic-Android.apk';
    fetch(androidUrl, {method: 'HEAD', cache: 'no-store'}).then(response => {
      if (!response.ok) return;
      androidApkLink.href = androidUrl;
      androidApkLink.hidden = false;
    }).catch(() => {});
    const iosIpaUrl = spotubeServerBase + '/JessicaMusic-iOS.ipa';
    fetch(iosIpaUrl, {method: 'HEAD', cache: 'no-store'}).then(response => {
      if (!response.ok) return;
      iosProfileLink.href = iosIpaUrl;
      iosProfileLink.hidden = false;
    }).catch(() => {});
    try {
      const info = await fetch(spotubeServerBase + '/api/network').then(r => r.json());
      if (info.windowsDownload) {
        windowsDownload.querySelector('a').href = spotubeServerBase + '/JessicaMusic-PC.zip';
        windowsDownload.hidden = false;
      }
      const lanUrls = info.lanUrls || [];
      lanUrl = lanUrls.find(({ url }) => url === location.origin)?.url || lanUrls[0]?.url || '';
    } catch {}
  } else if (location.protocol.startsWith('http') && location.hostname !== '127.0.0.1' && location.hostname !== 'localhost') {
    lanUrl = location.origin + location.pathname;
    const releaseBase = 'https://github.com/duytrungquanaudio-star/jessica-music/releases/download/v2.3.0';
    androidApkLink.href = releaseBase + '/JessicaMusic-Android.apk';
    androidApkLink.hidden = false;
    iosProfileLink.href = releaseBase + '/JessicaMusic-iOS.ipa';
    iosProfileLink.hidden = false;
    windowsDownload.querySelector('a').href = 'https://github.com/duytrungquanaudio-star/jessica-music/releases/download/v2.0.0/JessicaMusic-PC.zip';
    windowsDownload.hidden = false;
  }

  if (lanUrl) {
    const qrSrc = 'https://api.qrserver.com/v1/create-qr-code/?size=196x196&margin=8&data=' + encodeURIComponent(lanUrl);
    qrBox.innerHTML = '<div class="qr-card"><img class="qr-img" src="' + qrSrc + '" alt="Mã QR" width="172" height="172">'
      + '<div class="qr-url-row"><code>' + escapeHTML(lanUrl) + '</code><button type="button" class="outline qr-copy-btn" data-action="copy-lan-url" data-id="' + escapeHTML(lanUrl) + '">Sao chép</button></div>'
      + '<small>' + (spotubeServerBase ? 'Quét bằng camera iPhone hoặc Android (cùng Wi-Fi với máy tính).' : 'Mở trực tiếp từ mọi máy tính và điện thoại trên toàn cầu.') + '</small></div>';
  } else {
    qrBox.innerHTML = '<p class="media-hint">Chạy <b>JessicaMusic.exe</b> trên máy tính để mở cổng Wi-Fi LAN cho điện thoại.</p>';
  }
}

function getCollectionTrackIds(id) {
  const raw = id === 'liked' ? [...liked] : (collection(id)?.tracks || []);
  return raw.filter(entry => Boolean(getTrack(entry)));
}

const actions = {
  'toggle-sidebar': () => $('.app').classList.toggle('sidebar-collapsed'),
  'nav-back': () => { if (historyPos > 0) { historyPos -= 1; go(historyStack[historyPos], false); } },
  'nav-forward': () => { if (historyPos < historyStack.length - 1) { historyPos += 1; go(historyStack[historyPos], false); } },
  'refresh-home': () => { homeOffset += 1; renderContent(); toast('Đã làm mới danh mục Home'); },
  'home-genre': genre => { homeGenre = genre; renderContent(); },
  greet: (id, node) => {
    const sprite = node.firstElementChild;
    const caption = $('#companion-caption');
    if (sprite.classList.contains('waving')) return;
    const messages = [
      'Jessica chào bạn! ♫',
      isPlaying() ? 'Đang chill “' + current.title + '” cùng bạn nè ✨' : 'Bấm Now Playing để hát Karaoke đồng bộ nhé 🎧',
      'Nhấn Ctrl+K để tìm bài hát & nghệ sĩ toàn cầu!'
    ];
    sprite.classList.add('waving');
    caption.textContent = messages[companionGreetIndex % messages.length];
    companionGreetIndex += 1;
    setTimeout(() => sprite.classList.remove('waving'), 1200);
    setTimeout(() => { caption.textContent = ''; }, 3200);
  },
  'shelf-scroll': payload => {
    const [shelfId, dir] = payload.split('|');
    const row = $('#shelf-' + shelfId);
    if (row) row.scrollBy({left: Number(dir) * Math.max(360, row.clientWidth * 0.72), behavior: 'smooth'});
  },
  'lyric-mode': mode => {
    lyricMode = mode;
    document.querySelectorAll('[data-action="lyric-mode"]').forEach(b => b.classList.toggle('active', b.dataset.id === mode));
    renderStageLyrics();
  },
  'lyric-offset': delta => adjustLyricOffset(Number(delta) || 0),
  'lyric-offset-reset': () => resetLyricOffset(),
  play: togglePlayPause,
  previous: () => move(-1),
  next: () => move(1),
  track: (id, node) => start((node.dataset.context || id).split(','), id),
  queued: id => loadTrack(id, true),
  'queue-remove': idxStr => {
    const idx = Number(idxStr);
    if (Number.isInteger(idx) && idx > queueIndex && idx < queue.length) { queue.splice(idx, 1); renderQueue(); }
  },
  collection: id => { const ids = getCollectionTrackIds(id); if (ids.length) start(ids); },
  'collection-shuffle': id => {
    const ids = getCollectionTrackIds(id);
    if (!ids.length) return;
    shuffled = true;
    document.querySelectorAll('[data-action="shuffle"]').forEach(n => n.setAttribute('aria-pressed', 'true'));
    start(ids, ids[Math.floor(Math.random() * ids.length)]);
  },
  'play-recent': () => { if (recent.length) start(recent); },
  'play-cached-all': () => {
    const ids = [...trackRegistry.values()].filter(t => !trackById.has(t.id) && serverCachedMp3.has(sanitizeTrackId(t.id))).map(t => t.id);
    if (ids.length) start(ids);
  },
  'play-artist-all': () => { const ids = activeArtistState.tracks.map(t => t.id); if (ids.length) start(ids); },
  'shuffle-artist-all': () => {
    const ids = activeArtistState.tracks.map(t => t.id);
    if (!ids.length) return;
    shuffled = true;
    start(ids, ids[Math.floor(Math.random() * ids.length)]);
  },
  'play-artist-album': idxStr => {
    const alb = activeArtistState.albums[Number(idxStr)];
    if (alb?.tracks?.length) start(alb.tracks.map(t => t.id));
  },
  'open-artist': (name, node) => { if (chartDialog.open) chartDialog.close(); openArtistProfile(name, node.dataset.artistId || ''); },
  'follow-artist': toggleFollowArtist,
  'play-local-all': () => { const ids = getLocalAudioIds(); if (ids.length) start(ids); },
  'play-sora-all': () => { const ids = soraTracks.map(t => t.id); if (ids.length) start(ids); },
  'play-discover-all': () => { const ids = discoverTracks.map(t => t.id); if (ids.length) start(ids); },
  'shuffle-discover': () => { if (discoverTracks.length) { discoverOffset = (discoverOffset + 8) % discoverTracks.length; renderContent(); } },
  'open-ytm': () => {
    const sum = window.JessicaYTMusic?.getSummary?.();
    if (sum?.signedIn) go('ytmusic');
    else openYtmDialog();
  },
  'open-ytm-modal': () => openYtmDialog(),
  'close-ytm': () => $('#ytm-dialog')?.close(),
  'ytm-tab': tab => switchYtmTab(tab),
  'ytm-open-signin': () => {
    window.JessicaYTMusic?.openYouTubeSignInWindow?.();
    setYtmStatus('Đã mở cửa sổ Đăng nhập YouTube Music — đăng nhập xong bạn có thể dán Link Playlist, Access Token hoặc Cookie để đồng bộ ngay.');
  },
  'ytm-oauth-go': async () => {
    const YTM = window.JessicaYTMusic;
    if (!YTM) return;
    if (YTM.hasNativeSoraSignIn(spotubeServerBase)) {
      try {
        await YTM.signInSoraStyle(spotubeServerBase, msg => setYtmStatus(msg));
        registerYtmTracks();
        syncYtmSidebarButton();
        $('#ytm-dialog')?.close();
        go('ytmusic');
        toast('Đã đăng nhập YouTube Music & đồng bộ toàn bộ thư viện thành công!');
      } catch (e) {
        setYtmStatus(e.message || 'Không thể đăng nhập YouTube Music.');
      }
      return;
    }
    const cid = $('#ytm-client-id')?.value?.trim() || '';
    if (cid) YTM.setClientId(cid);
    const r = YTM.startGoogleOAuth(cid);
    if (r?.openedDirectSignIn) {
      setYtmStatus('Trên trình duyệt Web thuần: hãy dùng tab "Link Playlist / Kênh" để tải nhạc ngay lập tức, hoặc mở bằng App Mobile v2.3.0 / App PC để đăng nhập 1 chạm tự động giống Sora.');
    } else {
      setYtmStatus('Đang chờ bạn xác nhận đăng nhập Google trong cửa sổ bật lên…');
    }
  },
  'ytm-resync': async () => {
    const YTM = window.JessicaYTMusic;
    const acc = YTM?.getSummary?.().account;
    if (!YTM || !acc) return;
    try {
      toast('Đang đồng bộ lại thư viện YouTube Music…');
      if (acc.cookie) await YTM.syncWithCookie(acc.cookie, spotubeServerBase, () => {});
      else if (acc.token) await YTM.syncWithAccessToken(acc.token, () => {});
      registerYtmTracks();
      syncYtmSidebarButton();
      renderContent();
      toast('Đã cập nhật thư viện YouTube Music mới nhất!');
    } catch (e) {
      toast('Đồng bộ lại lỗi: ' + e.message);
    }
  },
  'ytm-sync-token': async () => {
    const tok = $('#ytm-token-input')?.value?.trim() || '';
    if (!tok) { setYtmStatus('Hãy dán Google OAuth Access Token trước.'); return; }
    try {
      await window.JessicaYTMusic.syncWithAccessToken(tok, msg => setYtmStatus(msg));
      registerYtmTracks();
      syncYtmSidebarButton();
      $('#ytm-dialog')?.close();
      go('ytmusic');
      toast('Đã đồng bộ tài khoản YouTube Music thành công!');
    } catch (e) { setYtmStatus('Lỗi: ' + e.message); }
  },
  'ytm-import-playlist': async () => {
    const url = $('#ytm-playlist-url')?.value?.trim() || '';
    if (!url) { setYtmStatus('Hãy dán link Playlist hoặc Kênh YouTube Music.'); return; }
    try {
      const res = await window.JessicaYTMusic.importPlaylistUrl(url, spotubeServerBase, msg => setYtmStatus(msg));
      registerYtmTracks();
      syncYtmSidebarButton();
      $('#ytm-dialog')?.close();
      go('ytmusic');
      toast(`Đã tải ${res.playlist.tracks.length} bài từ “${res.playlist.title}”!`);
    } catch (e) { setYtmStatus('Lỗi: ' + e.message); }
  },
  'ytm-sync-cookie': async () => {
    const cookie = $('#ytm-cookie-input')?.value?.trim() || '';
    if (!cookie) { setYtmStatus('Hãy dán Cookie phiên music.youtube.com.'); return; }
    try {
      await window.JessicaYTMusic.syncWithCookie(cookie, spotubeServerBase, msg => setYtmStatus(msg));
      registerYtmTracks();
      syncYtmSidebarButton();
      $('#ytm-dialog')?.close();
      go('ytmusic');
      toast('Đã đồng bộ thư viện YouTube Music qua phiên đăng nhập!');
    } catch (e) { setYtmStatus('Lỗi: ' + e.message); }
  },
  'ytm-play-all': () => {
    const list = window.JessicaYTMusic?.getAllTracks?.() || [];
    if (list.length) { list.forEach(registerTrack); start(list.map(t => t.id)); }
  },
  'ytm-play-playlist': id => {
    const pl = window.JessicaYTMusic?.getState?.().playlists?.find(p => p.id === id);
    if (pl?.tracks?.length) { pl.tracks.forEach(registerTrack); start(pl.tracks.map(t => t.id)); }
  },
  'ytm-download-all': () => runYtmBatchDownload(),
  'ytm-cancel-download': () => { window.JessicaYTMusic?.cancelBatchDownload?.(); toast('Đang dừng tải hàng loạt…'); },
  'ytm-signout': async () => {
    await window.JessicaYTMusic?.signOut?.(spotubeServerBase);
    ytmBatchState = { done: 0, total: 0, failed: 0, label: '' };
    syncYtmSidebarButton();
    renderContent();
    toast('Đã đăng xuất YouTube Music.');
  },
  'chart-filter': f => { chartFilter = f; renderContent(); },
  'chart-start': () => start(chartTracks.map(t => t.id)),
  'cache-chart-all': () => startBatchCache(chartTracks, 'Top 100 Việt Nam'),
  'cache-artist-all': () => startBatchCache(activeArtistState.tracks, activeArtistState.name),
  'cache-collection': id => startBatchCache(getTracks(getCollectionTrackIds(id)), collection(id)?.title || 'Liked Songs'),
  'stop-batch-cache': () => { batchCache.cancelled = true; },
  'chart-details': id => openSourcesDialog(id),
  'open-sources': () => openSourcesDialog(current.id),
  'refresh-sources': () => { const t = getTrack(activeSourceTrackId); if (t) loadSpotubeAlternativeMatches(t); },
  'pick-yt-source': (videoId, node) => {
    const tid = node.dataset.trackId || activeSourceTrackId;
    const t = getTrack(tid);
    if (!t || !videoId) return;
    registerTrack({...t, videoId});
    current = getTrack(tid);
    loadSequence += 1;
    const seqNow = loadSequence;
    if (isNativeMobileApp) {
      document.body.classList.add('is-loading');
      toast('Đang đổi nguồn nhạc…');
      MobileAudio.resolveStreamUrl(current, videoId, { forceOnline: true, bypassCache: true }).then(stream => {
        if (seqNow !== loadSequence) return;
        if (stream?.url) playNativeAudio(stream.url, 'mp3', true);
        else { document.body.classList.remove('is-loading'); toast('Không thể tải nguồn này.'); }
      });
    } else if (spotubeServerBase) { playNativeAudio(buildServerAudioUrl(current, videoId), 'mp3', true); toast('Đã đổi nguồn phát nhạc'); }
    else playYouTubeVideo(videoId, current, loadSequence);
    loadSpotubeAlternativeMatches(current);
  },
  'chart-video': () => { const t = getTrack(activeSourceTrackId); if (t) loadTrack(t.id, true, 'youtube-mv'); },
  'chart-audio-preview': () => { const t = getTrack(activeSourceTrackId); if (t?.previewUrl) loadTrack(t.id, true, 'preview'); },
  'chart-preview': () => { const t = getTrack(activeSourceTrackId); if (t?.url) loadApplePreviewInDialog(t); },
  'chart-clear-media': () => { if (activeSourceTrackId) deleteLocalMedia(activeSourceTrackId); },
  'chart-lyrics': () => { chartDialog.close(); go('now'); },
  'chart-local': () => { const id = activeSourceTrackId; if (localMedia.get(id)?.audio) { chartDialog.close(); loadTrack(id, true, 'local'); } },
  'close-chart': () => chartDialog.close(),
  'chart-dock': () => setChartDocked(!chartDialog.classList.contains('docked')),
  'download-mp3': async () => {
    const t = getTrack(chartDialog.open ? activeSourceTrackId : current.id);
    if (!t) return;
    if (isNativeMobileApp) {
      if (trackById.has(t.id) || isTrackReadyOffline(t.id)) {
        toast('“' + t.title + '” đã có sẵn trên điện thoại để nghe Offline!');
        return;
      }
      toast('Đang lưu “' + t.title + '” vào điện thoại để nghe Offline…');
      try {
        const res = await MobileAudio.downloadTrackOffline(t);
        if (res?.ok) {
          serverCachedMp3.add(sanitizeTrackId(t.id));
          renderContent();
          trackMusicPing({ event_type: 'music_download', target: 'track_offline', item: t.title });
          toast('✓ Đã lưu “' + t.title + '” Offline trên máy!');
        } else {
          toast('Không thể tải bài này lúc này.');
        }
      } catch {
        toast('Lỗi tải nhạc offline.');
      }
      return;
    }
    if (trackById.has(t.id)) {
      trackMusicPing({ event_type: 'music_download', target: 'track_mp3', item: t.title });
      const a = document.createElement('a'); a.href = 'assets/audio/' + t.id + '.mp3'; a.download = t.title + '.mp3'; a.click();
      return;
    }
    if (spotubeServerBase) {
      toast('Đang xuất file MP3 128kbps cho “' + t.title + '”…');
      trackMusicPing({ event_type: 'music_download', target: 'track_mp3', item: t.title });
      const a = document.createElement('a'); a.href = buildServerDownloadUrl(t); a.download = t.title + '.mp3'; a.click();
      return;
    }
    const cloudUrl = getCloudAudioUrl(t.id);
    if (cloudUrl) {
      const ext = cloudUrl.endsWith('.mp3') ? '.mp3' : '.m4a';
      toast('Đang tải file nhạc “' + t.title + '”' + ext + '…');
      trackMusicPing({ event_type: 'music_download', target: 'track_mp3', item: t.title });
      const a = document.createElement('a'); a.href = cloudUrl; a.download = t.title + ext; a.click();
      return;
    }
    toast('Tải bản PC (JessicaMusic.exe) để tải MP3 mọi bài hát bất kỳ.');
  },
  'auto-next': () => {
    autoAdvance = !autoAdvance;
    document.querySelectorAll('[data-action="auto-next"]').forEach(n => n.setAttribute('aria-pressed', String(autoAdvance)));
    save();
    toast(autoAdvance ? 'Đã bật tự chuyển bài' : 'Đã tắt tự chuyển bài');
  },
  'open-eq': () => { renderEQDialog(); eqDialog.showModal(); },
  'close-eq': () => eqDialog.close(),
  'eq-preset': key => {
    const preset = EQ_PRESETS[key]; if (!preset) return;
    eqPreset = key; eqGains = [...preset.gains]; applyEQGains(); renderEQDialog(); save();
    toast('EQ: ' + preset.name);
  },
  'set-speed': r => {
    playbackRate = Number(r) || 1;
    audio.playbackRate = playbackRate;
    try { ytEngine?.setPlaybackRate?.(playbackRate); } catch {}
    applyEQGains(); renderEQDialog(); save();
    toast(`Tốc độ: ${playbackRate.toFixed(2)}×`);
  },
  'open-timer': () => { updateSleepTimerUI(); timerDialog.showModal(); },
  'close-timer': () => timerDialog.close(),
  'set-timer': opt => { setSleepTimer(opt); timerDialog.close(); },
  'open-mobile-app': openMobileAppDialog,
  'close-mobile-app': () => mobileDialog.close(),
  'install-pwa': async () => {
    if (!deferredInstallPrompt) return;
    const promptEv = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await promptEv.prompt();
      const choice = await promptEv.userChoice;
      if (choice?.outcome === 'accepted' && !pwaInstallTracked) {
        pwaInstallTracked = true;
        trackMusicPing({ event_type: 'music_download', target: 'pwa_install', item: 'JessicaMusic PWA' });
      }
    } catch {}
    openMobileAppDialog();
  },
  'copy-lan-url': url => { if (url) navigator.clipboard?.writeText(url).then(() => toast('Đã sao chép: ' + url)).catch(() => toast(url)); },
  'cycle-theme': () => {
    const idx = THEMES.findIndex(t => t.id === currentTheme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id);
    drawVisualizerFrame();
    save();
    toast('Giao diện: ' + next.label);
  },
  like: toggleLike,
  add: id => showDialog('add', id),
  create: () => showDialog('create'),
  edit: id => showDialog('edit', id),
  'delete-playlist': id => {
    const idx = playlists.findIndex(p => p.id === id);
    if (idx === -1) return;
    const removed = playlists[idx].title;
    playlists.splice(idx, 1); save(); go('library'); toast('Đã xóa playlist “' + removed + '”');
  },
  'remove-track': payload => {
    const [plId, tId] = payload.split('|');
    const pl = playlists.find(p => p.id === plId);
    if (!pl) return;
    pl.tracks = pl.tracks.filter(t => t !== tId);
    save(); renderSidebar(); renderContent();
  },
  'close-dialog': () => dialog.close(),
  queue: () => { queueOpen = !queueOpen; updateQueue(); },
  mute: () => {
    audio.muted = !audio.muted;
    try { if (audio.muted) ytEngine?.mute?.(); else ytEngine?.unMute?.(); } catch {}
    const node = $('[data-action="mute"]');
    node.innerHTML = svg(audio.muted ? 'muted' : 'volume');
  },
  shuffle: () => {
    shuffled = !shuffled;
    if (shuffled) randomizeNext(current.id); else queue = [...queueContext];
    queueIndex = queue.indexOf(current.id);
    document.querySelectorAll('[data-action="shuffle"]').forEach(n => n.setAttribute('aria-pressed', String(shuffled)));
    renderQueue();
  },
  repeat: () => {
    repeat = !repeat;
    audio.loop = false;
    document.querySelectorAll('[data-action="repeat"]').forEach(n => n.setAttribute('aria-pressed', String(repeat)));
  }
};

document.addEventListener('click', event => {
  const node = event.target.closest('[data-view],[data-action]');
  if (!node) return;
  if (node.dataset.view) go(node.dataset.view);
  else actions[node.dataset.action]?.(node.dataset.id, node);
});

$('#quick-search').addEventListener('submit', e => { e.preventDefault(); go('search'); triggerOnlineSearch(search.value); });
search.addEventListener('input', () => { if (view !== 'search') go('search'); triggerOnlineSearch(search.value); });

document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault(); search.focus(); search.select(); return;
  }
  if (event.target.matches('input,textarea,select,[contenteditable]')) return;
  if (dialog.open || eqDialog.open || timerDialog.open || mobileDialog.open || (chartDialog.open && !chartDialog.classList.contains('docked'))) return;

  if (event.key === '/') { event.preventDefault(); search.focus(); }
  else if (event.code === 'Space') { event.preventDefault(); actions.play(); }
  else if (event.key === 'ArrowRight') { event.preventDefault(); if (event.shiftKey) move(1); else seekToTime(getCurrentTime() + 5); }
  else if (event.key === 'ArrowLeft') { event.preventDefault(); if (event.shiftKey) move(-1); else seekToTime(getCurrentTime() - 5); }
  else if (event.key === 'm' || event.key === 'M') actions.mute();
  else if (event.key === 'f' || event.key === 'F' || event.key === 'l' || event.key === 'L') go(view === 'now' ? 'home' : 'now');
});

$('#volume').addEventListener('input', event => {
  const val = Number(event.target.value);
  audio.volume = val / 100;
  try { ytEngine?.setVolume?.(val); } catch {}
  if (audio.muted && val > 0) actions.mute();
  setRange(event.target, val);
  save();
});

$('#seek').addEventListener('input', event => {
  const dur = getDuration();
  if (dur > 0) seekToTime((dur * Number(event.target.value)) / 1000);
});

audio.addEventListener('ended', handleTrackEnded);
audio.addEventListener('error', () => {
  if (activeEngine !== 'audio' || !audio.src) return;
  if (activeSourceMode === 'mp3' && audioFallbackTriedForSeq !== loadSequence) {
    audioFallbackTriedForSeq = loadSequence;
    playItunesPreviewFallback(current, loadSequence);
  }
});

['play', 'pause', 'ended', 'emptied'].forEach(e => audio.addEventListener(e, syncTransport));
['playing', 'canplay', 'error', 'abort'].forEach(e => audio.addEventListener(e, () => document.body.classList.remove('is-loading')));
audio.addEventListener('waiting', () => { if (!audio.paused) document.body.classList.add('is-loading'); });
['timeupdate', 'loadedmetadata', 'durationchange'].forEach(e => audio.addEventListener(e, syncTime));
audio.addEventListener('loadedmetadata', () => {
  const realDur = Math.round(audio.duration || 0);
  if (view === 'now' && realDur > 20 && lyricsTrackId === current.id && (!lyricsFetchedDuration || Math.abs(realDur - lyricsFetchedDuration) > 10)) {
    loadLyricsForTrack(current.id);
  }
});

window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredInstallPrompt = event; });
window.addEventListener('appinstalled', () => {
  if (!pwaInstallTracked) {
    pwaInstallTracked = true;
    trackMusicPing({ event_type: 'music_download', target: 'pwa_install', item: 'JessicaMusic PWA' });
  }
});
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// YouTube Music Sign-In & Batch Download Helpers
let ytmBatchState = { done: 0, total: 0, failed: 0, label: '' };

function setYtmStatus(msg) {
  const el = $('#ytm-dialog-status');
  if (el) el.textContent = msg || '';
}

function switchYtmTab(tab = 'google') {
  document.querySelectorAll('.ytm-tab').forEach(b => b.classList.toggle('active', b.dataset.id === tab));
  ['google', 'playlist', 'cookie'].forEach(k => {
    const pane = $('#ytm-pane-' + k);
    if (pane) pane.hidden = k !== tab;
  });
}

function openYtmDialog() {
  const dlg = $('#ytm-dialog');
  if (!dlg) return;
  const cidInput = $('#ytm-client-id');
  if (cidInput && window.JessicaYTMusic) cidInput.value = window.JessicaYTMusic.getSummary().clientId || '';
  setYtmStatus('');
  switchYtmTab('google');
  if (!dlg.open) dlg.showModal();
}

function syncYtmSidebarButton() {
  const btn = $('#ytm-sidebar-btn');
  const label = $('#ytm-sidebar-label');
  if (!btn || !label || !window.JessicaYTMusic) return;
  const sum = window.JessicaYTMusic.getSummary();
  btn.classList.toggle('connected', sum.signedIn);
  if (sum.signedIn) {
    const shortName = sum.account?.name || 'YouTube Music';
    label.textContent = sum.totalTracks ? `${shortName} (${sum.totalTracks})` : shortName;
  } else {
    label.textContent = 'Đăng nhập YouTube Music';
  }
}

function registerYtmTracks() {
  if (!window.JessicaYTMusic) return;
  window.JessicaYTMusic.getAllTracks().forEach(registerTrack);
}

async function saveWebOfflineBlob(track, blob) {
  const db = await mediaDatabase;
  await new Promise((resolve, reject) => {
    const tx = db.transaction('tracks', 'readwrite');
    tx.objectStore('tracks').put({ id: track.id, audio: blob });
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  localMedia.set(track.id, { ...(localMedia.get(track.id) || {}), audio: blob });
}

async function runYtmBatchDownload(customTracks) {
  if (!window.JessicaYTMusic) return;
  const targetTracks = Array.isArray(customTracks) && customTracks.length ? customTracks : window.JessicaYTMusic.getAllTracks();
  if (!targetTracks.length) { toast('Chưa có bài hát nào trong thư viện YouTube Music để tải.'); return; }
  ytmBatchState = { done: 0, total: targetTracks.length, failed: 0, label: 'Đang chuẩn bị tải toàn bộ nhạc…' };
  if (view === 'ytmusic') renderContent();
  toast(`Bắt đầu tải ${targetTracks.length} bài hát từ YouTube Music…`);

  const result = await window.JessicaYTMusic.batchDownloadAll(targetTracks, {
    serverBase: spotubeServerBase,
    getCloudUrl: t => getCloudAudioUrl(t),
    saveWebOfflineBlob,
    isAlreadyOffline: id => isTrackReadyOffline(id),
    onProgress: p => {
      ytmBatchState = {
        done: p.done,
        total: p.total,
        failed: p.failed,
        label: `Đang tải (${p.index}/${p.total}): ${p.title}`
      };
      if (view === 'ytmusic') renderContent();
    }
  });

  ytmBatchState = {
    done: result.done || 0,
    total: result.total || 0,
    failed: result.failed || 0,
    label: result.cancelled
      ? `Đã tạm dừng tải (${result.done}/${result.total} bài)`
      : `Hoàn tất tải ${result.done}/${result.total} bài${result.failed ? ` (${result.failed} bài cần PC/App để trích trực tiếp)` : ' — sẵn sàng nghe Offline!'}`
  };
  if (view === 'ytmusic') renderContent();
  toast(ytmBatchState.label);
}

$('#ytm-takeout-file')?.addEventListener('change', async ev => {
  const file = ev.target.files?.[0];
  if (!file || !window.JessicaYTMusic) return;
  try {
    setYtmStatus('Đang đọc file ' + file.name + '…');
    const text = await file.text();
    const res = await window.JessicaYTMusic.importTakeoutText(file.name, text);
    registerYtmTracks();
    syncYtmSidebarButton();
    $('#ytm-dialog')?.close();
    go('ytmusic');
    toast(`Đã nhập ${res.playlist.tracks.length} bài từ ${file.name}!`);
  } catch (e) {
    setYtmStatus('Lỗi đọc file: ' + e.message);
  }
  ev.target.value = '';
});

window.addEventListener('jessica:ytm-token-received', async ev => {
  const token = ev.detail?.token;
  if (!token || !window.JessicaYTMusic) return;
  try {
    setYtmStatus('Đã nhận xác thực Google — đang đồng bộ toàn bộ nhạc YouTube Music…');
    await window.JessicaYTMusic.syncWithAccessToken(token, msg => setYtmStatus(msg));
    registerYtmTracks();
    syncYtmSidebarButton();
    $('#ytm-dialog')?.close();
    go('ytmusic');
    toast('Đã đăng nhập & đồng bộ toàn bộ YouTube Music thành công!');
  } catch (e) {
    setYtmStatus('Lỗi đồng bộ YouTube Music: ' + e.message);
  }
});

// Boot sequence
registerYtmTracks();
syncYtmSidebarButton();
const oauthRedirectToken = window.JessicaYTMusic?.checkOAuthHashRedirect?.();
if (oauthRedirectToken) {
  window.dispatchEvent(new CustomEvent('jessica:ytm-token-received', { detail: { token: oauthRedirectToken } }));
}
document.querySelectorAll('[data-icon]').forEach(node => node.innerHTML = svg(node.dataset.icon));
document.querySelectorAll('[data-action="auto-next"]').forEach(node => node.setAttribute('aria-pressed', String(autoAdvance)));
if (window.JessicaThemeStudio) {
  window.JessicaThemeStudio.init({ onOpenStudio: () => go('settings'), onToast: toast });
} else {
  applyTheme(currentTheme);
}
audio.volume = Number.isFinite(saved.volume) ? Math.min(1, Math.max(0, saved.volume)) : 0.72;
setRange($('#volume'), audio.volume * 100);
applyEQGains();
updateQueue();
loadTrack(current.id, false);

if (window.JESSICA_OTA) {
  window.addEventListener('jessica:ota-ready', ev => {
    const ver = ev?.detail?.version || '';
    toast('✨ Đã đồng bộ nhạc & hình nền mới (v' + ver + ') — mở lại app để áp dụng!');
  });
}

const params = new URLSearchParams(location.search);
const initialTheme = params.get('theme');
if (initialTheme) applyTheme(initialTheme);
const initialArtist = params.get('artist');
const initialView = params.get('view');
if (initialArtist) openArtistProfile(initialArtist);
else if (params.get('fs') === '1') go('now', false);
else go(initialView && (['now', 'home', 'chart', 'artists', 'search', 'library', 'liked', 'recent', 'local-files', 'downloads', 'stats', 'settings', 'sora-mixes', 'discover-new', 'ytmusic'].includes(initialView) || collection(initialView)) ? initialView : 'home', false);
restoreMedia();

$('#android-apk-link')?.addEventListener('click', () => trackMusicPing({ event_type: 'music_download', target: 'android_apk', item: 'JessicaMusic-Android.apk' }));
$('#ios-profile-link')?.addEventListener('click', () => trackMusicPing({ event_type: 'music_download', target: 'ios_ipa', item: 'JessicaMusic-iOS.ipa' }));
$('#windows-download a')?.addEventListener('click', () => trackMusicPing({ event_type: 'music_download', target: 'windows_pc', item: 'JessicaMusic-PC.zip' }));

const explicitSrc = params.get('src') || '';
const utmSource = params.get('utm_source') || '';
const hasFbclid = params.has('fbclid');
const isFbRef = /(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/i.test((() => { try { return new URL(document.referrer).hostname; } catch { return ''; } })());
const isFbUa = /FBAN|FBAV|FBIOS|FB_IAB|Messenger/i.test(navigator.userAgent || '');
const isFacebookVisit = hasFbclid || isFbRef || isFbUa || /^(fb|facebook|messenger)$/i.test(utmSource.trim()) || /^(fb|facebook)$/i.test(explicitSrc.trim());

trackMusicPing({
  event_type: 'music_visit',
  src: explicitSrc || (isFacebookVisit ? 'facebook' : 'direct_app'),
  fbclid: hasFbclid,
  utm_source: utmSource,
  referrer: document.referrer || (isFacebookVisit ? 'https://facebook.com/' : ''),
  page: initialView || (initialArtist ? 'artist' : 'home')
});
