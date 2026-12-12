(() => {
  const THEME_KEY = 'jessica_theme_studio_v2';
  const CUSTOM_WP_KEY = 'jessica_custom_wp_data_v1';

  const PRESET_THEMES = [
    { id: 'neon', cat: 'dark', tone: 'dark', name: 'Jessica Neon', shortName: 'Jessica Neon', desc: 'Mặc định JessicaAI Store — neon hồng & xanh cyan đậm chất đêm', swatch: 'linear-gradient(135deg, #120918 0%, #ff3887 55%, #49d9ea 100%)', dot: '#ff3887' },
    { id: 'obsidian', cat: 'dark', tone: 'dark', name: 'Obsidian Dark', shortName: 'Obsidian', desc: 'Màu đen sâu tối giản chuẩn phòng thu studio', swatch: 'linear-gradient(135deg, #0b0b0d 0%, #1c1c24 100%)', dot: '#22c55e' },
    { id: 'liquid-glass', cat: 'glass', tone: 'dark', name: 'Liquid Glass', shortName: 'Liquid Glass', desc: 'Kính lỏng trong suốt iOS/VisionOS, viền sáng specular', swatch: 'linear-gradient(135deg, #0b1a3d 0%, #38bdf8 55%, #818cf8 100%)', dot: '#7dd3fc' },
    { id: 'aurora-mesh', cat: 'glass', tone: 'dark', name: 'Aurora & Mesh', shortName: 'Aurora', desc: 'Dải cực quang chuyển động mượt trên nền mesh đa sắc', swatch: 'linear-gradient(135deg, #064e3b 0%, #4f46e5 55%, #db2777 100%)', dot: '#34d399' },
    { id: 'rose-quartz', cat: 'glass', tone: 'dark', name: 'Rosé Quartz', shortName: 'Rosé Quartz', desc: 'Kính mờ thạch anh hồng dịu mắt, ánh hoàng hôn mềm mại', swatch: 'linear-gradient(135deg, #24101d 0%, #f472b6 58%, #fda4af 100%)', dot: '#f472b6' },
    { id: 'y2k-hologram', cat: 'glass', tone: 'dark', name: 'Iridescent Holo', shortName: 'Holo Glass', desc: 'Kính cầu vồng Y2K chuyển sắc cyan, tím lavender & hồng', swatch: 'linear-gradient(135deg, #0b0d24 0%, #67e8f9 50%, #e879f9 100%)', dot: '#67e8f9' },
    { id: 'clay-soft3d', cat: '3d', tone: 'light', name: 'Claymorphism 3D', shortName: 'Clay 3D', desc: 'Đất sét nổi khối 3D mềm mại, sáng dịu & bóng 2 tầng', swatch: 'linear-gradient(135deg, #e5eaf4 0%, #c7d2fe 55%, #bbf7d0 100%)', dot: '#4f46e5' },
    { id: 'dark-clay', cat: '3d', tone: 'dark', name: 'Dark Clay 3D', shortName: 'Dark Clay', desc: 'Đất sét 3D tông xám chàm ban đêm, nổi khối mịn không chói', swatch: 'linear-gradient(135deg, #1a1d26 0%, #312e81 60%, #818cf8 100%)', dot: '#818cf8' },
    { id: 'brutalist-mono', cat: '3d', tone: 'light', name: 'Swiss Editorial', shortName: 'Swiss Mono', desc: 'Tạp chí in tối giản nét mảnh sắc sảo, tương phản rõ ràng', swatch: 'linear-gradient(135deg, #ffffff 0%, #e4e4e7 75%, #18181b 100%)', dot: '#111111' },
    { id: 'velvet-sunset', cat: 'dark', tone: 'dark', name: 'Velvet Sunset', shortName: 'Velvet', desc: 'Không gian đĩa than ấm áp, rượu vang & hổ phách', swatch: 'linear-gradient(135deg, #270e18 0%, #9d174d 55%, #f59e0b 100%)', dot: '#f59e0b' },
    { id: 'cyber-neon', cat: 'dark', tone: 'dark', name: 'Neon Synthwave', shortName: 'Synthwave', desc: 'Tối sâu tương phản cao, viền sáng cyan & magenta', swatch: 'linear-gradient(135deg, #060417 0%, #0891b2 55%, #d946ef 100%)', dot: '#22d3ee' },
    { id: 'golden-luxury', cat: 'dark', tone: 'dark', name: 'Black & Gold', shortName: 'Gold Noir', desc: 'Hi-Fi sang trọng với sắc đen tuyền & điểm nhấn vàng kim', swatch: 'linear-gradient(135deg, #090806 0%, #422006 55%, #eab308 100%)', dot: '#eab308' },
    { id: 'amoled-pitch', cat: 'dark', tone: 'dark', name: 'AMOLED Pitch', shortName: 'AMOLED', desc: 'Đen tuyệt đối #000000 tối ưu màn hình OLED & tiết kiệm pin', swatch: 'linear-gradient(135deg, #000000 0%, #0b1f12 75%, #1db954 100%)', dot: '#1db954' },
    { id: 'spotify-emerald', cat: 'dark', tone: 'dark', name: 'Emerald Lounge', shortName: 'Emerald', desc: 'Xanh ngọc lục bảo êm dịu, cảm giác phòng nghe acoustic', swatch: 'linear-gradient(135deg, #040f0a 0%, #065f46 55%, #10b981 100%)', dot: '#10b981' },
    { id: 'crimson-noir', cat: 'dark', tone: 'dark', name: 'Crimson Noir', shortName: 'Crimson', desc: 'Đỏ ruby trầm lắng trên nền than tối đầy chiều sâu', swatch: 'linear-gradient(135deg, #0c0608 0%, #881337 55%, #f43f5e 100%)', dot: '#f43f5e' },
    { id: 'tokyo-night', cat: 'dark', tone: 'dark', name: 'Tokyo Night', shortName: 'Tokyo Night', desc: 'Đêm mưa Tokyo xanh tím dịu nhẹ, đọc lâu không mỏi mắt', swatch: 'linear-gradient(135deg, #16161e 0%, #24283b 55%, #7aa2f7 100%)', dot: '#7aa2f7' },
    { id: 'catppuccin-mocha', cat: 'dark', tone: 'dark', name: 'Catppuccin Mocha', shortName: 'Mocha', desc: 'Bảng màu pastel cà phê ấm áp & dịu mắt kinh điển', swatch: 'linear-gradient(135deg, #1e1e2e 0%, #313244 55%, #cba6f7 100%)', dot: '#cba6f7' },
    { id: 'nord-polar', cat: 'dark', tone: 'dark', name: 'Nordic Fjord', shortName: 'Nordic', desc: 'Xanh băng Bắc Âu thanh tĩnh, cân bằng sắc độ hoàn hảo', swatch: 'linear-gradient(135deg, #242933 0%, #3b4252 55%, #88c0d0 100%)', dot: '#88c0d0' },
    { id: 'dracula-bloom', cat: 'dark', tone: 'dark', name: 'Dracula Bloom', shortName: 'Dracula', desc: 'Tím khói cổ điển pha sắc hồng hoa anh đào nhẹ nhàng', swatch: 'linear-gradient(135deg, #1e1f29 0%, #44475a 55%, #ff79c6 100%)', dot: '#ff79c6' },
    { id: 'frost-light', cat: 'glass', tone: 'light', name: 'Frost Daylight', shortName: 'Frost Light', desc: 'Kính mờ bạch kim sáng dịu tinh khiết cho ban ngày', swatch: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 55%, #ede9fe 100%)', dot: '#0284c7' },
    { id: 'sakura-cloud', cat: 'light', tone: 'light', name: 'Sakura Mist', shortName: 'Sakura', desc: 'Sương mai hoa anh đào Nhật Bản nhẹ nhàng, thanh thoát', swatch: 'linear-gradient(135deg, #fdf2f6 0%, #fbcfe8 55%, #fed7aa 100%)', dot: '#db2777' },
    { id: 'matcha-sage', cat: 'light', tone: 'light', name: 'Matcha Zen', shortName: 'Matcha', desc: 'Trà xanh matcha dịu nhẹ giúp tập trung & thư giãn', swatch: 'linear-gradient(135deg, #eff4eb 0%, #d9f99d 55%, #a7f3d0 100%)', dot: '#4d7c0f' },
    { id: 'solar-cream', cat: 'light', tone: 'light', name: 'Cream Editorial', shortName: 'Cream', desc: 'Giấy ngà ấm áp như trang sách nhạc, chống chói ban ngày', swatch: 'linear-gradient(135deg, #f7f1e3 0%, #fde68a 55%, #fdba74 100%)', dot: '#c2410c' }
  ];

  const CATEGORIES = [
    { id: 'all', label: `Tất cả (${PRESET_THEMES.length})` },
    { id: 'glass', label: 'Glass & Aurora' },
    { id: 'dark', label: 'Dark & Hi-Fi' },
    { id: '3d', label: '3D & Nghệ thuật' },
    { id: 'light', label: 'Sáng & Editorial' },
    { id: 'anime', label: 'Anime / Japanese' }
  ];

  const getAnimeData = () => window.JESSICA_ANIME_THEMES || { groups: [], items: [] };

  let state = {
    theme: 'neon',
    category: 'anime',
    group: 'all',
    search: '',
    blur: 6,
    dim: 35,
    accent: '#ff3b9a',
    accent2: '#38e8ff',
    bgTint: '#110a16',
    glow: '255, 59, 154',
    customName: ''
  };

  try {
    const saved = JSON.parse(localStorage.getItem(THEME_KEY) || '{}');
    if (saved && typeof saved === 'object') {
      state = { ...state, ...saved };
    }
  } catch {}

  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function hexToRgbTuple(hex) {
    const clean = String(hex || '').replace('#', '');
    if (clean.length !== 6) return '255, 59, 154';
    const r = parseInt(clean.slice(0, 2), 16) || 255;
    const g = parseInt(clean.slice(2, 4), 16) || 59;
    const b = parseInt(clean.slice(4, 6), 16) || 154;
    return `${r}, ${g}, ${b}`;
  }

  function rgbToHex(r, g, b) {
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    return '#' + [clamp(r), clamp(g), clamp(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function thumbUrl(item) {
    if (item.localThumb) return item.localThumb;
    return `https://lh3.googleusercontent.com/d/${encodeURIComponent(item.id)}=w480`;
  }

  function fullUrl(item) {
    if (item.localFull) return item.localFull;
    return `https://lh3.googleusercontent.com/d/${encodeURIComponent(item.id)}=w1920`;
  }

  function saveState() {
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify({
        theme: state.theme,
        category: state.category,
        group: state.group,
        blur: state.blur,
        dim: state.dim,
        accent: state.accent,
        accent2: state.accent2,
        bgTint: state.bgTint,
        glow: state.glow,
        customName: state.customName
      }));
    } catch {}
  }

  function applyWallpaperVars() {
    const root = document.documentElement.style;
    const blur = Math.max(0, Math.min(24, Number(state.blur) || 0));
    const dim = Math.max(10, Math.min(85, Number(state.dim) || 35));
    root.setProperty('--wp-blur', `${blur}px`);
    root.setProperty('--wp-dim', (dim / 100).toFixed(2));
    root.setProperty('--anime-tint', state.bgTint || '#0d111a');
    root.setProperty('--anime-accent', state.accent || '#ff3b9a');
    root.setProperty('--anime-accent2', state.accent2 || '#38e8ff');
    root.setProperty('--anime-glow', state.glow || hexToRgbTuple(state.accent));
  }

  function getActiveShortLabel() {
    if (state.theme === 'anime:custom') return state.customName ? state.customName.slice(0, 14) : 'Ảnh riêng';
    if (state.theme.startsWith('anime:')) {
      const id = state.theme.slice(6);
      const hit = getAnimeData().items.find(x => x.id === id);
      if (hit) return hit.id === 'jessica-store-exclusive' ? 'JessicaAI' : hit.name.slice(0, 14);
      return 'Anime';
    }
    const preset = PRESET_THEMES.find(t => t.id === state.theme) || PRESET_THEMES[0];
    return preset.shortName;
  }

  function applyTheme(themeId = state.theme, persist = true, extraPalette = null) {
    const raw = String(themeId || 'neon');
    const rootEl = document.documentElement;
    const wpImg = document.getElementById('theme-wallpaper-img');
    const lbl = document.getElementById('theme-label');

    if (raw.startsWith('anime:')) {
      state.theme = raw;
      rootEl.removeAttribute('data-theme');
      rootEl.setAttribute('data-tone', 'dark');
      rootEl.setAttribute('data-has-wallpaper', '1');

      let imgUrl = '';
      if (raw === 'anime:custom') {
        imgUrl = localStorage.getItem(CUSTOM_WP_KEY) || '';
      } else {
        const fid = raw.slice(6);
        const hit = getAnimeData().items.find(x => x.id === fid);
        if (hit) {
          imgUrl = fullUrl(hit);
          state.accent = hit.accent;
          state.accent2 = hit.accent2;
          state.bgTint = hit.bgTint;
          state.glow = hit.glow || hexToRgbTuple(hit.accent);
        }
      }

      if (extraPalette) {
        state.accent = extraPalette.accent || state.accent;
        state.accent2 = extraPalette.accent2 || state.accent2;
        state.bgTint = extraPalette.bgTint || state.bgTint;
        state.glow = extraPalette.glow || hexToRgbTuple(state.accent);
      }

      if (wpImg) wpImg.style.backgroundImage = imgUrl ? `url("${imgUrl}")` : 'none';
      applyWallpaperVars();
    } else {
      const found = PRESET_THEMES.find(t => t.id === raw) || PRESET_THEMES[0];
      state.theme = found.id;
      rootEl.removeAttribute('data-has-wallpaper');
      rootEl.setAttribute('data-tone', found.tone || 'dark');
      if (wpImg) wpImg.style.backgroundImage = 'none';
      const st = rootEl.style;
      st.removeProperty('--anime-tint');
      st.removeProperty('--anime-accent');
      st.removeProperty('--anime-accent2');
      st.removeProperty('--anime-glow');

      if (found.id === 'neon') rootEl.removeAttribute('data-theme');
      else rootEl.setAttribute('data-theme', found.id);
    }

    if (lbl) lbl.textContent = getActiveShortLabel();
    if (persist) saveState();
    renderPopover();
    updateActiveCards();
  }

  function updateActiveCards() {
    document.querySelectorAll('.ts-card[data-theme-id], .ts-pop-item[data-theme-id]').forEach(el => {
      el.classList.toggle('active', el.dataset.themeId === state.theme);
    });
  }

  function extractPaletteFromDataUrl(dataUrl) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        try {
          const w = 48, h = 48;
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;
          let rSum = 0, gSum = 0, bSum = 0, cnt = 0;
          let bestA = [255, 59, 154], bestScore = -1;
          let bestA2 = [56, 232, 255], bestScore2 = -1;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2];
            rSum += r; gSum += g; bSum += b; cnt++;
            const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
            const sat = mx > 0 ? (mx - mn) / mx : 0;
            const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
            if (lum > 0.22 && lum < 0.88) {
              const score = sat * 2.2 + (1 - Math.abs(lum - 0.6));
              if (score > bestScore) { bestScore = score; bestA = [r, g, b]; }
              else if (score > bestScore2) {
                const dist = Math.abs(r - bestA[0]) + Math.abs(g - bestA[1]) + Math.abs(b - bestA[2]);
                if (dist > 80) { bestScore2 = score; bestA2 = [r, g, b]; }
              }
            }
          }
          const avgR = cnt ? rSum / cnt : 16;
          const avgG = cnt ? gSum / cnt : 16;
          const avgB = cnt ? bSum / cnt : 26;
          const bgTint = rgbToHex(avgR * 0.22 + 8, avgG * 0.22 + 8, avgB * 0.24 + 12);
          const lift = rgb => rgb.map(v => Math.min(245, Math.round(v * 0.85 + 36)));
          const a1 = lift(bestA);
          const a2 = bestScore2 > 0 ? lift(bestA2) : [Math.min(245, a1[0] + 24), Math.min(245, a1[1] + 20), Math.min(245, a1[2] + 32)];
          resolve({
            bgTint,
            accent: rgbToHex(a1[0], a1[1], a1[2]),
            accent2: rgbToHex(a2[0], a2[1], a2[2]),
            glow: `${a1[0]}, ${a1[1]}, ${a1[2]}`
          });
        } catch { resolve(null); }
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  function resizeDataUrlForStorage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 1600;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.84));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function triggerCustomUpload(onToast) {
    let input = document.getElementById('ts-wallpaper-file-input');
    if (!input) {
      input = document.createElement('input');
      input.type = 'file';
      input.id = 'ts-wallpaper-file-input';
      input.accept = 'image/*';
      input.hidden = true;
      document.body.append(input);
    }
    input.value = '';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeDataUrlForStorage(file);
        localStorage.setItem(CUSTOM_WP_KEY, dataUrl);
        state.customName = file.name.replace(/\.[^.]+$/, '');
        const palette = await extractPaletteFromDataUrl(dataUrl);
        applyTheme('anime:custom', true, palette);
        if (onToast) onToast('✓ Đã áp dụng ảnh nền từ máy & tự đổi màu theo ảnh!');
      } catch {
        if (onToast) onToast('Ảnh quá lớn hoặc không đọc được, hãy chọn ảnh nhỏ hơn.');
      }
    };
    input.click();
  }

  function applyRandomTheme(onToast) {
    const animeItems = getAnimeData().items;
    if (state.category === 'anime' && animeItems.length) {
      const pick = animeItems[Math.floor(Math.random() * animeItems.length)];
      applyTheme('anime:' + pick.id, true);
      if (onToast) onToast('Ngẫu nhiên: ' + pick.name);
    } else {
      const pool = [
        ...PRESET_THEMES.map(t => ({ id: t.id, name: t.name })),
        ...animeItems.slice(0, 30).map(a => ({ id: 'anime:' + a.id, name: a.name }))
      ];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      applyTheme(pick.id, true);
      if (onToast) onToast('Giao diện: ' + pick.name);
    }
  }

  function renderPopover() {
    const pop = document.getElementById('theme-popover');
    if (!pop) return;
    const animeItems = getAnimeData().items;
    const jessicaItem = animeItems[0];
    const itemsHtml = [
      jessicaItem ? `<button type="button" class="ts-pop-item ts-pop-exclusive ${state.theme === 'anime:' + jessicaItem.id ? 'active' : ''}" data-theme-id="anime:${esc(jessicaItem.id)}">
        <span class="ts-pop-swatch" style="background-image:url('${esc(thumbUrl(jessicaItem))}');background-size:cover;background-position:center"></span>
        <span class="ts-pop-meta"><strong>${esc(jessicaItem.name)} <em class="ts-badge-mini">SHOP</em></strong><small>Ảnh nền cá nhân hóa độc quyền JessicaAI Store</small></span>
      </button>` : '',
      ...PRESET_THEMES.map(t => `<button type="button" class="ts-pop-item ${state.theme === t.id ? 'active' : ''}" data-theme-id="${esc(t.id)}">
        <span class="ts-pop-swatch" style="background:${t.swatch}"></span>
        <span class="ts-pop-meta"><strong>${esc(t.name)}</strong><small>${esc(t.desc)}</small></span>
      </button>`)
    ].join('');

    pop.innerHTML = `
      <div class="ts-pop-head">
        <strong>Themes (${PRESET_THEMES.length} + ${animeItems.length} Anime)</strong>
        <div class="ts-pop-head-btns">
          <button type="button" data-ts-action="random">Random</button>
          <button type="button" data-ts-action="open-studio">Studio</button>
        </div>
      </div>
      <div class="ts-pop-list">${itemsHtml}</div>
    `;
  }

  function togglePopover(force) {
    const pop = document.getElementById('theme-popover');
    if (!pop) return;
    const show = typeof force === 'boolean' ? force : pop.hidden;
    if (show) renderPopover();
    pop.hidden = !show;
  }

  function getFilteredAnime() {
    const items = getAnimeData().items;
    const q = (state.search || '').trim().toLowerCase();
    return items.filter(it => {
      if (state.group && state.group !== 'all' && it.group !== state.group) return false;
      if (q && !it.name.toLowerCase().includes(q) && !(it.colName || '').toLowerCase().includes(q) && !(it.groupLabel || '').toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderStudioGridInto(container) {
    if (!container) return;
    const animeData = getAnimeData();

    if (state.category === 'anime') {
      const filtered = getFilteredAnime();
      const groupOpts = (animeData.groups || []).map(g =>
        `<option value="${esc(g.id)}" ${state.group === g.id ? 'selected' : ''}>${esc(g.label)}</option>`
      ).join('');

      container.innerHTML = `
        <div class="ts-anime-controls">
          <select id="ts-group-select" class="ts-select" aria-label="Chủ đề ảnh nền">${groupOpts}</select>
          <input id="ts-anime-search" class="ts-search" type="search" value="${esc(state.search)}" placeholder="Tìm tên artwork...">
          <label class="ts-slider-ctrl">
            <span>Mờ nền <b id="ts-blur-val">${state.blur}px</b></span>
            <input id="ts-blur-slider" type="range" min="0" max="24" step="1" value="${state.blur}">
          </label>
          <label class="ts-slider-ctrl">
            <span>Độ dịu <b id="ts-dim-val">${state.dim}%</b></span>
            <input id="ts-dim-slider" type="range" min="10" max="85" step="1" value="${state.dim}">
          </label>
          <span class="ts-count-note">${filtered.length} artwork • màu tự thích ứng</span>
        </div>
        <div class="ts-anime-grid">
          ${filtered.map(it => {
            const tid = 'anime:' + it.id;
            const active = state.theme === tid ? ' active' : '';
            const feat = it.featured ? ' featured' : '';
            return `<button type="button" class="ts-card ts-anime-card${active}${feat}" data-theme-id="${esc(tid)}">
              <div class="ts-anime-thumb">
                <img src="${esc(thumbUrl(it))}" alt="${esc(it.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
                ${it.featured ? '<span class="ts-exclusive-tag">JESSICAAI EXCLUSIVE</span>' : ''}
                <span class="ts-palette-dots" aria-hidden="true">
                  <i style="background:${esc(it.accent)}"></i>
                  <i style="background:${esc(it.accent2)}"></i>
                  <i style="background:${esc(it.bgTint)}"></i>
                </span>
              </div>
              <strong title="${esc(it.name)}">${esc(it.name)}</strong>
              <small>${esc(it.colName || it.groupLabel || '')}</small>
            </button>`;
          }).join('')}
        </div>
      `;

      const sel = container.querySelector('#ts-group-select');
      const inp = container.querySelector('#ts-anime-search');
      const blurSlider = container.querySelector('#ts-blur-slider');
      const dimSlider = container.querySelector('#ts-dim-slider');

      sel?.addEventListener('change', () => {
        state.group = sel.value;
        saveState();
        renderStudioGridInto(container);
      });
      inp?.addEventListener('input', () => {
        state.search = inp.value;
        renderStudioGridInto(container);
        const reInp = container.querySelector('#ts-anime-search');
        if (reInp) { reInp.focus(); reInp.setSelectionRange(reInp.value.length, reInp.value.length); }
      });
      blurSlider?.addEventListener('input', () => {
        state.blur = Number(blurSlider.value);
        const bv = container.querySelector('#ts-blur-val');
        if (bv) bv.textContent = state.blur + 'px';
        applyWallpaperVars();
        saveState();
      });
      dimSlider?.addEventListener('input', () => {
        state.dim = Number(dimSlider.value);
        const dv = container.querySelector('#ts-dim-val');
        if (dv) dv.textContent = state.dim + '%';
        applyWallpaperVars();
        saveState();
      });
    } else {
      const list = state.category === 'all'
        ? PRESET_THEMES
        : PRESET_THEMES.filter(t => t.cat === state.category);
      container.innerHTML = `
        <div class="ts-preset-grid">
          ${list.map(t => `<button type="button" class="ts-card ts-preset-card ${state.theme === t.id ? 'active' : ''}" data-theme-id="${esc(t.id)}">
            <div class="ts-preset-swatch" style="background:${t.swatch}">
              <span class="ts-preset-dot" style="background:${t.dot}"></span>
            </div>
            <strong>${esc(t.name)}</strong>
            <small>${esc(t.desc)}</small>
          </button>`).join('')}
        </div>
      `;
    }
  }

  function renderSettingsView(cachedCount = 0) {
    const animeCount = getAnimeData().items.length;
    const tabsHtml = CATEGORIES.map(c => {
      const label = c.id === 'anime' ? `Anime / Japanese (${animeCount})` : c.label;
      return `<button type="button" class="ts-cat-btn ${state.category === c.id ? 'active' : ''}" data-ts-cat="${c.id}">${label}</button>`;
    }).join('');

    return `
      <div class="view-head">
        <div>
          <h1 class="view-title">Settings</h1>
          <p class="view-copy">Giao diện (Multi-Theme Studio &amp; ${animeCount} Anime), cá nhân hóa JessicaAI Store, EQ &amp; phím tắt</p>
        </div>
      </div>

      <section class="ts-studio-panel">
        <div class="ts-studio-head">
          <div>
            <h2>Giao diện &amp; Chất liệu UI (Multi-Theme Studio)</h2>
            <p>Chọn phong cách dịu mắt hoặc Anime / JessicaAI Store tự đổi màu theo ảnh nền</p>
          </div>
          <div class="ts-studio-actions">
            <button type="button" class="outline" data-ts-action="random">Ngẫu nhiên</button>
            <button type="button" class="outline" data-ts-action="upload">Ảnh từ máy</button>
          </div>
        </div>
        <div class="ts-cat-tabs">${tabsHtml}</div>
        <div id="ts-studio-body"></div>
      </section>

      <div class="ts-extra-grid">
        <section class="ts-sub-panel">
          <h3>Audio Studio &amp; Hẹn giờ</h3>
          <div class="ts-sub-row">
            <div>
              <strong>Bộ chỉnh âm 5-Band EQ &amp; Tốc độ phát</strong>
              <p>Tùy chỉnh Bass Boost, Vocal, Nightcore, Slowed &amp; tốc độ phát nhạc</p>
            </div>
            <button type="button" class="primary" data-action="open-eq">Mở EQ</button>
          </div>
          <div class="ts-sub-row">
            <div>
              <strong>Hẹn giờ tắt nhạc thông minh</strong>
              <p>Tự động dừng phát sau hết bài hoặc 5–60 phút</p>
            </div>
            <button type="button" class="outline" data-action="open-timer">Hẹn giờ</button>
          </div>
          <div class="ts-sub-row">
            <div>
              <strong>Tải App Mobile (Android .apk / iOS .ipa) &amp; PC</strong>
              <p>Hiện có ${cachedCount} bài hát sẵn sàng phát trực tiếp không quảng cáo</p>
            </div>
            <button type="button" class="outline" data-action="open-mobile-app">Tải App</button>
          </div>
        </section>

        <section class="ts-sub-panel">
          <h3>Phím tắt nhanh trên máy tính</h3>
          <div class="ts-shortcuts">
            <span><kbd>Space</kbd> Phát / Tạm dừng</span>
            <span><kbd>Ctrl K</kbd> Tìm bài hát</span>
            <span><kbd>N</kbd> Bài tiếp theo</span>
            <span><kbd>P</kbd> Bài trước đó</span>
            <span><kbd>← / →</kbd> Tua ±5 giây</span>
            <span><kbd>M</kbd> Tắt / Bật tiếng</span>
          </div>
        </section>
      </div>
    `;
  }

  function mountSettingsView() {
    const body = document.getElementById('ts-studio-body');
    if (body) renderStudioGridInto(body);
  }

  function init({ onOpenStudio, onToast } = {}) {
    applyTheme(state.theme, false);

    // Delegated clicks for popover & Settings Multi-Theme Studio
    document.addEventListener('click', event => {
      const pop = document.getElementById('theme-popover');
      const pillBtn = event.target.closest('[data-action="toggle-theme-popover"]');
      if (pillBtn) {
        event.stopPropagation();
        togglePopover();
        return;
      }

      const themeCard = event.target.closest('[data-theme-id]');
      if (themeCard) {
        const tid = themeCard.dataset.themeId;
        applyTheme(tid, true);
        if (pop && !pop.hidden && themeCard.closest('#theme-popover')) {
          togglePopover(false);
        }
        return;
      }

      const catBtn = event.target.closest('[data-ts-cat]');
      if (catBtn) {
        state.category = catBtn.dataset.tsCat;
        saveState();
        document.querySelectorAll('.ts-cat-btn').forEach(b => b.classList.toggle('active', b.dataset.tsCat === state.category));
        mountSettingsView();
        return;
      }

      const tsAction = event.target.closest('[data-ts-action]');
      if (tsAction) {
        const act = tsAction.dataset.tsAction;
        if (act === 'random') {
          applyRandomTheme(onToast);
          if (pop && !pop.hidden) renderPopover();
        } else if (act === 'upload') {
          triggerCustomUpload(onToast);
        } else if (act === 'open-studio') {
          togglePopover(false);
          if (onOpenStudio) onOpenStudio();
        }
        return;
      }

      if (pop && !pop.hidden && !event.target.closest('#theme-popover')) {
        togglePopover(false);
      }
    });
  }

  window.JessicaThemeStudio = {
    PRESET_THEMES,
    init,
    applyTheme,
    togglePopover,
    renderSettingsView,
    mountSettingsView,
    getState: () => state
  };
})();
