(() => {
  const STORAGE_KEY = 'jessica_ota_snapshot_v1';
  const BUNDLED_VERSION = 24;
  const BASE_URL = 'https://duytrungquanaudio-star.github.io/jessica-music/';

  function isNativeApp() {
    try {
      return Boolean(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
    } catch {
      return false;
    }
  }

  // 1. Synchronously apply cached OTA snapshot (if newer than bundled app version)
  // Runs right before theme-studio.js and app.js initialize -> zero flicker & 100% offline-safe!
  let activeVersion = BUNDLED_VERSION;
  if (isNativeApp()) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const snap = JSON.parse(raw);
        if (snap && Number(snap.version) > BUNDLED_VERSION) {
          if (snap.themesData?.items?.length) window.JESSICA_ANIME_THEMES = snap.themesData;
          if (snap.discoverCatalog?.tracks?.length) window.DISCOVER_CATALOG = snap.discoverCatalog;
          if (snap.artistsCatalog?.tracks?.length) window.ARTISTS_CATALOG = snap.artistsCatalog;
          if (snap.audioManifest?.files && Object.keys(snap.audioManifest.files).length) window.JESSICA_CLOUD_AUDIO = snap.audioManifest;
          if (snap.soraCatalog?.tracks?.length) window.SORA_CATALOG = snap.soraCatalog;
          activeVersion = Number(snap.version);
        } else if (snap && Number(snap.version) <= BUNDLED_VERSION) {
          // Bundled app is already equal or newer than old OTA cache -> clean up stale cache
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
    }
  }

  window.JESSICA_OTA = {
    bundledVersion: BUNDLED_VERSION,
    activeVersion,
    baseUrl: BASE_URL
  };

  async function fetchText(url) {
    const http = window.Capacitor?.Plugins?.CapacitorHttp;
    if (http && typeof http.get === 'function') {
      const res = await http.get({ url, responseType: 'text', connectTimeout: 10000, readTimeout: 15000 });
      if (res.status < 200 || res.status >= 300) throw new Error('HTTP ' + res.status);
      return typeof res.data === 'string' ? res.data : JSON.stringify(res.data || '');
    }
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.text();
  }

  function evalWindowScript(code) {
    const sandbox = {};
    new Function('window', code)(sandbox);
    return sandbox;
  }

  // 2. Background OTA check (runs quietly after app boots)
  async function checkForOtaUpdates() {
    if (!isNativeApp()) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    try {
      const metaText = await fetchText(BASE_URL + 'ota-version.json?t=' + Date.now());
      const meta = JSON.parse(metaText);
      const remoteVer = Number(meta?.version || 0);
      if (!remoteVer || remoteVer <= activeVersion) return;

      const q = '?v=' + remoteVer + '&t=' + Date.now();
      const [themesCode, discoverCode, artistsCode, manifestCode, soraCode] = await Promise.all([
        fetchText(BASE_URL + 'themes-data.js' + q),
        fetchText(BASE_URL + 'discover-catalog.js' + q),
        fetchText(BASE_URL + 'artists-catalog.js' + q),
        fetchText(BASE_URL + 'audio-manifest.js' + q),
        fetchText(BASE_URL + 'sora-catalog.js' + q)
      ]);

      const themesData = evalWindowScript(themesCode).JESSICA_ANIME_THEMES;
      const discoverCatalog = evalWindowScript(discoverCode).DISCOVER_CATALOG;
      const artistsCatalog = evalWindowScript(artistsCode).ARTISTS_CATALOG;
      const audioManifest = evalWindowScript(manifestCode).JESSICA_CLOUD_AUDIO;
      const soraCatalog = evalWindowScript(soraCode).SORA_CATALOG;

      if (!themesData?.items?.length || !artistsCatalog?.tracks?.length || !audioManifest?.files) {
        return;
      }

      const snapshot = {
        version: remoteVer,
        updated: meta.updated || new Date().toISOString(),
        summary: meta.summary || '',
        themesData,
        discoverCatalog,
        artistsCatalog,
        audioManifest,
        soraCatalog
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      window.JESSICA_OTA.pendingVersion = remoteVer;
      window.dispatchEvent(new CustomEvent('jessica:ota-ready', { detail: { version: remoteVer, summary: meta.summary || '' } }));
    } catch {
      // Silent fallback to bundled data when offline or unreachable
    }
  }

  if (isNativeApp()) {
    window.addEventListener('load', () => {
      setTimeout(checkForOtaUpdates, 2500);
    }, { once: true });
  }
})();
