/* ─── Gallery: music, visuals and writing in one grid ─────────────────────
   Renders BEVO.gallery from content.js. Filters narrow the grid by type.
   <div id="gallery-grid" data-limit="6">  shows only the first six (home page)
   Clicking a tile opens it full size in a viewer (with the player for
   music and video). Likes and views come from js/engage.js.
──────────────────────────────────────────────────────────────────────── */

(function () {
  const grid = document.getElementById('gallery-grid');
  const filtersEl = document.getElementById('gallery-filters');
  if (!window.BEVO || !BEVO.gallery) return;

  const ALL = BEVO.gallery;
  const byId = Object.fromEntries(ALL.map(it => [it.id, it]));
  const limit = grid ? parseInt(grid.dataset.limit, 10) : 0;
  const items = grid ? (limit > 0 ? ALL.slice(0, limit) : ALL) : [];
  // Image paths in content.js are relative to the site root
  const ROOT = window.BEVO_ROOT || '';
  const local = p => (!p || /^(https?:)?\/\//.test(p) || p.startsWith('/') ? p : ROOT + p);
  const E = window.BEVO_ENGAGE;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Filters match the hero: music · visuals · writing. Visuals covers art and video.
  const TYPES = [
    { key: 'all',     label: 'All',     types: null },
    { key: 'music',   label: 'Music',   types: ['music'] },
    { key: 'visuals', label: 'Visuals', types: ['art', 'video'] },
    { key: 'writing', label: 'Writing', types: ['writing'] },
  ];
  const inFilter = (f, type) => { const t = TYPES.find(x => x.key === f); return !t || !t.types || t.types.includes(type); };
  const TYPE_LABEL = { music: 'Music', art: 'Visuals', writing: 'Writing', video: 'Video' };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const compact = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k' : String(n);

  const ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>',
    eye:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    play:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg>',
  };

  // Artist names link to their profile on the Artists page
  const artistHref = name => {
    const a = (BEVO.featured || []).find(f => f.name === name);
    return a ? `${ROOT}pages/artists.html#spot-${a.id}` : '';
  };
  const artistName = it => {
    const h = artistHref(it.artist);
    return h ? `<a href="${esc(h)}">${esc(it.artist)}</a>` : esc(it.artist);
  };

  const ytThumb = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
  const posterOf = it => local(it.poster || it.cover) || (it.youtube ? ytThumb(it.youtube) : '');

  // ── Filters ───────────────────────────────────────────────────────────
  let filter = 'all';
  if (grid && filtersEl) {
    filtersEl.innerHTML = TYPES.map(t => {
      const n = items.filter(i => inFilter(t.key, i.type)).length;
      return `<button type="button" class="gf-btn" data-f="${t.key}" aria-pressed="${t.key === 'all'}">${t.label}<span class="gf-n">${n}</span></button>`;
    }).join('');
    filtersEl.addEventListener('click', e => {
      const b = e.target.closest('[data-f]');
      if (!b) return;
      filter = b.dataset.f;
      filtersEl.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      applyFilter();
    });
  }

  // ── Tiles ─────────────────────────────────────────────────────────────
  function media(it) {
    if (it.type === 'art') {
      return `<img src="${esc(local(it.src))}" alt="" loading="lazy">`;
    }
    if (it.type === 'music') {
      return it.cover
        ? `<img src="${esc(local(it.cover))}" alt="" loading="lazy"><span class="gt-play">${ICON.play}</span>`
        : `<div class="gt-cover">
             <span class="gt-cover-title">${esc(it.title)}</span>
             ${it.tracks ? `<ol class="gt-cover-tracks">${it.tracks.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
           </div><span class="gt-play">${ICON.play}</span>`;
    }
    if (it.type === 'writing') {
      const lines = (it.text || []).slice(0, 6);
      return `<div class="gt-words">${lines.map(l => l ? `<span>${esc(l)}</span>` : '<span class="gt-gap"></span>').join('')}</div>`;
    }
    if (it.type === 'video') {
      const poster = posterOf(it);
      return `${it.preview
        ? `<video class="gt-preview" src="${esc(local(it.preview))}" ${poster ? `poster="${esc(poster)}"` : ''} muted loop playsinline preload="none"></video>`
        : poster ? `<img src="${esc(poster)}" alt="" loading="lazy">` : '<div class="gt-cover"></div>'}
        <span class="gt-play">${ICON.play}</span>`;
    }
    return '';
  }

  if (grid) grid.innerHTML = items.map((it, i) => `
    <article class="gt gt-${it.type}" data-i="${i}" data-type="${it.type}">
      <button type="button" class="gt-open" aria-label="Open ${esc(it.title)}, ${TYPE_LABEL[it.type]} by ${esc(it.artist)}">
        <div class="gt-media">${media(it)}<span class="gt-tags"><span class="gt-type">${TYPE_LABEL[it.type]}</span>${it.sample ? '<span class="gt-type gt-sample">Sample</span>' : ''}</span></div>
      </button>
      <div class="gt-foot">
        <div class="gt-meta">
          <h3 class="gt-title">${esc(it.title)}</h3>
          <p class="gt-artist">${artistName(it)}</p>
        </div>
        <div class="gt-stats">
          <button type="button" class="gt-like" data-like="${esc(it.id)}" aria-pressed="false">${ICON.heart}<span class="gt-count" data-likes></span></button>
          <span class="gt-views" data-views-wrap>${ICON.eye}<span class="gt-count" data-views></span></span>
        </div>
      </div>
    </article>`).join('') + `<p class="gallery-empty" hidden></p>`;

  const tiles = grid ? [...grid.querySelectorAll('.gt')] : [];
  const empty = grid && grid.querySelector('.gallery-empty');

  function applyFilter() {
    if (!grid) return;
    let shown = 0;
    tiles.forEach(t => {
      const on = inFilter(filter, t.dataset.type);
      t.hidden = !on;
      if (on) shown++;
    });
    empty.hidden = shown > 0;
    empty.textContent = 'Nothing here yet.';
  }
  applyFilter();

  // ── Counts ────────────────────────────────────────────────────────────
  function paintCounts(id) {
    const on = E && E.online;
    const c = E ? E.get(id) : { likes: 0, views: 0 };
    const mine = E && E.isLiked(id);
    document.querySelectorAll(`[data-like="${CSS.escape(id)}"]`).forEach(b => {
      b.setAttribute('aria-pressed', String(!!mine));
      const n = b.querySelector('[data-likes]');
      n.textContent = on ? compact(c.likes) : '';
      b.setAttribute('aria-label', `${mine ? 'Unlike' : 'Like'}${on ? `, ${c.likes} ${c.likes === 1 ? 'like' : 'likes'}` : ''}`);
      const views = b.parentElement.querySelector('[data-views-wrap]');
      if (views) {
        views.hidden = !on;
        views.querySelector('[data-views]').textContent = compact(c.views);
        views.setAttribute('aria-label', `${c.views} ${c.views === 1 ? 'view' : 'views'}`);
        views.setAttribute('role', 'img');
      }
    });
  }

  if (E) {
    E.onChange(paintCounts);
    // Every item on the page: gallery tiles and BEVO Artists works alike
    const ids = [...new Set([...document.querySelectorAll('[data-like]')].map(b => b.dataset.like))];
    ids.forEach(paintCounts);
    E.load(ids);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-like]');
    if (!b || !E) return;
    E.toggleLike(b.dataset.like);
    b.classList.remove('is-pop'); void b.offsetWidth; b.classList.add('is-pop');
  });

  // ── Video previews play only while on screen ──────────────────────────
  const previews = grid ? grid.querySelectorAll('.gt-preview') : [];
  if (previews.length && !reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause();
    }), { threshold: 0.4 });
    previews.forEach(v => io.observe(v));
  }

  // ── Viewer ────────────────────────────────────────────────────────────
  const dlg = document.getElementById('viewer');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const stage = dlg.querySelector('.vw-stage');
  const info = dlg.querySelector('.vw-info');
  let current = null;   // id of the item on show
  let seq = [];         // ids that prev / next step through
  let opener = null;    // what to give focus back to on close

  const visibleIds = () => tiles.filter(t => !t.hidden).map(t => items[+t.dataset.i].id);

  function stageFor(it) {
    if (it.type === 'art') {
      return `<img class="vw-img" src="${esc(local(it.src))}" alt="${esc(it.title)}">`;
    }
    if (it.type === 'music') {
      return it.appleEmbed
        ? `<iframe class="vw-music" src="${esc(it.appleEmbed)}" height="450"
             allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
             sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
             title="${esc(it.title)} by ${esc(it.artist)}"></iframe>`
        : it.cover ? `<img class="vw-img" src="${esc(local(it.cover))}" alt="${esc(it.title)} cover">` : media(it);
    }
    if (it.type === 'writing') {
      return `<div class="vw-words">${(it.text || []).map(l => l ? `<p>${esc(l)}</p>` : '<p class="gt-gap"></p>').join('')}</div>`;
    }
    if (it.type === 'video') {
      if (it.youtube) {
        return `<div class="vw-video vw-video-wide"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(it.youtube)}?autoplay=1&rel=0"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${esc(it.title)}"></iframe></div>`;
      }
      if (it.tiktok) {
        return `<div class="vw-video vw-video-tall"><iframe src="https://www.tiktok.com/embed/v2/${encodeURIComponent(it.tiktok)}"
          allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="${esc(it.title)}"></iframe></div>`;
      }
      return `<p class="vw-missing">This video isn't linked yet.</p>`;
    }
    return '';
  }

  function linksFor(it) {
    const l = [
      it.spotifyUrl && ['Spotify', it.spotifyUrl],
      it.appleUrl && ['Apple Music', it.appleUrl],
      it.youtube && ['Watch on YouTube', `https://www.youtube.com/watch?v=${encodeURIComponent(it.youtube)}`],
      it.link && ['Read', it.link],
    ].filter(Boolean);
    return l.length ? `<div class="vw-links">${l.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join('')}</div>` : '';
  }

  function open(id, list) {
    const it = byId[id];
    if (!it) return;
    if (list) seq = list;
    current = id;
    dlg.dataset.type = it.type;
    stage.innerHTML = stageFor(it);
    info.innerHTML = `
      <p class="vw-type">${TYPE_LABEL[it.type]}${it.meta ? `, ${esc(it.meta)}` : ''}${it.sample ? ' \u00b7 Sample artist' : ''}</p>
      <h3 class="vw-title" id="vw-title">${esc(it.title)}</h3>
      <p class="vw-artist">${artistName(it)}</p>
      ${it.line ? `<p class="vw-line">\u201c${esc(it.line)}\u201d</p>` : ''}
      ${it.tracks ? `<ol class="vw-tracks">${it.tracks.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
      ${linksFor(it)}
      <div class="gt-stats vw-stats">
        <button type="button" class="gt-like" data-like="${esc(it.id)}" aria-pressed="false">${ICON.heart}<span class="gt-count" data-likes></span></button>
        <span class="gt-views" data-views-wrap>${ICON.eye}<span class="gt-count" data-views></span></span>
      </div>`;
    const pos = seq.indexOf(id);
    dlg.querySelector('[data-vw="prev"]').disabled = pos <= 0;
    dlg.querySelector('[data-vw="next"]').disabled = pos === -1 || pos >= seq.length - 1;
    if (E) { E.view(it.id); paintCounts(it.id); }
    if (!dlg.open) dlg.showModal();
    // Keep keyboard focus on the viewer, not inside an embedded player
    dlg.querySelector('[data-vw="close"]').focus();
  }

  function step(d) {
    const next = seq[seq.indexOf(current) + d];
    if (next != null) open(next);
  }

  // Gallery tiles step through the tiles in view; BEVO Artists works through that artist's works
  document.addEventListener('click', e => {
    const tile = e.target.closest('.gt-open');
    if (tile && grid && grid.contains(tile)) {
      opener = tile;
      open(items[+tile.closest('.gt').dataset.i].id, visibleIds());
      return;
    }
    const w = e.target.closest('[data-open]');
    if (w) {
      opener = w;
      const box = w.closest('[data-seq]');
      open(w.dataset.open, box ? box.dataset.seq.split(',') : [w.dataset.open]);
    }
  });
  dlg.querySelector('[data-vw="close"]').addEventListener('click', () => dlg.close());
  dlg.querySelector('[data-vw="prev"]').addEventListener('click', () => step(-1));
  dlg.querySelector('[data-vw="next"]').addEventListener('click', () => step(1));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  // Stop any music or video when the viewer closes
  dlg.addEventListener('close', () => {
    stage.innerHTML = '';
    if (opener && document.contains(opener)) opener.focus();
  });
})();