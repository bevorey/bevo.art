/* ─── BEVO Artists ────────────────────────────────────────────────────────
   Renders BEVO.featured from content.js. Each artist's works are gallery
   ids, so a work here is the same item as in the gallery: same viewer,
   same likes and views (js/gallery.js and js/engage.js handle those).
   Home page: a row of slides, one artist at a time.
   Artists page (<div id="spot-track" data-mode="list">): every artist,
   one profile after another, with no carousel.
   Touch screens swipe. With a mouse or trackpad, click either side of the
   slide, or use the arrows, artist names or left/right keys in the bar below. It never moves on its own,
   so nobody gets cut off mid-song.
──────────────────────────────────────────────────────────────────────── */

// BEVO Artists mark: draw it in once, the first time it scrolls into view
(function () {
  const mark = document.getElementById('artists-mark');
  if (!mark) return;
  if (!('IntersectionObserver' in window)) return;
  mark.classList.add('is-waiting');
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    mark.classList.add('is-in');
    mark.classList.remove('is-waiting');
    io.disconnect();
  }, { threshold: 0.6 });
  io.observe(mark);
})();

(function () {
  const track = document.getElementById('spot-track');
  if (!track || !window.BEVO || !BEVO.featured || !BEVO.featured.length) return;

  const artists  = BEVO.featured;
  const listMode = track.dataset.mode === 'list';
  const ROOT = window.BEVO_ROOT || '';
  const local = p => (!p || /^(https?:)?\/\//.test(p) || p.startsWith('/') ? p : ROOT + p);
  const prevBtn  = document.getElementById('spot-prev');
  const nextBtn  = document.getElementById('spot-next');
  const countEl  = document.getElementById('spot-count');
  const namesEl  = document.getElementById('spot-names');
  const controls = document.getElementById('spot-controls');
  const sidePrev = document.getElementById('spot-side-prev');
  const sideNext = document.getElementById('spot-side-next');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pad = n => String(n).padStart(2, '0');
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LABEL = { music: 'Music', art: 'Visuals', video: 'Video', writing: 'Writing' };
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>';
  const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>';

  // Works come from the gallery, so both show the same item, likes and views
  const GALLERY = (BEVO.gallery || []);
  const byId = Object.fromEntries(GALLERY.map(it => [it.id, it]));
  function worksOf(a) {
    const picked = (a.works || []).map(id => byId[id]).filter(Boolean);
    if (!listMode) return picked;
    // Artists page: the picked works first, then everything else of theirs in the gallery
    return picked.concat(GALLERY.filter(it => it.artist === a.name && !picked.includes(it)));
  }

  // ── Work boxes ────────────────────────────────────────────────────────
  function workBox(it) {
    const label = `<p class="work-label">${LABEL[it.type] || it.type}</p>`;
    const open = inner => `<button type="button" class="work-open" data-open="${esc(it.id)}" aria-label="Open ${esc(it.title)}">${inner}</button>`;
    const head = `<div class="work-head"><h4 class="work-title">${esc(it.title)}</h4>${it.meta ? `<span class="work-meta">${esc(it.meta)}</span>` : ''}</div>`;
    let body = '';

    if (it.type === 'music') {
      // Same tile as the gallery: cover (or title and tracks) with a play button; plays in the viewer
      const PLAY = '<span class="gt-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg></span>';
      body = it.spotifyEmbed
        ? `${open(head)}
           <iframe class="work-player" src="${esc(it.spotifyEmbed)}" height="152" loading="lazy"
             allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
             title="${esc(it.title)} by ${esc(it.artist)} on Spotify"></iframe>`
        // No Spotify player yet: a bar the same size as the player, opening the viewer
        : `${head}${open(`<div class="work-bar">
            ${it.cover ? `<img class="work-bar-cover" src="${esc(local(it.cover))}" alt="" loading="lazy">` : `<span class="work-bar-cover work-bar-blank">${esc(it.title)}</span>`}
            <span class="work-bar-text"><span class="work-bar-title">${esc(it.title)}</span><span class="work-bar-artist">${esc(it.artist)}</span></span>
            <span class="work-bar-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg></span>
          </div>`)}`;
    } else if (it.type === 'art') {
      body = open(`<div class="work-image"><img src="${esc(local(it.src))}" alt="" loading="lazy"></div>
        <h4 class="work-title">${esc(it.title)}</h4>
        ${it.line ? `<p class="work-caption">${esc(it.line)}</p>` : ''}`);
    } else if (it.type === 'video') {
      const poster = local(it.poster) || (it.youtube ? `https://i.ytimg.com/vi/${encodeURIComponent(it.youtube)}/hqdefault.jpg` : '');
      body = open(`${poster ? `<div class="work-image"><img src="${esc(poster)}" alt="" loading="lazy"></div>` : ''}<h4 class="work-title">${esc(it.title)}</h4>`);
    } else if (it.type === 'writing') {
      const lines = (it.text || []).filter(Boolean).slice(0, 4);
      body = open(`<h4 class="work-title">${esc(it.title)}</h4>
        <blockquote class="work-excerpt">${lines.map(esc).join('<br>')}</blockquote>`);
    }

    return `
      <div class="work-box work-${it.type}">
        ${label}
        ${body}
        <div class="work-foot">
          ${it.appleUrl ? `<div class="work-links"><a href="${esc(it.appleUrl)}" target="_blank" rel="noopener">Apple Music</a></div>` : '<span></span>'}
          <div class="gt-stats">
            <button type="button" class="gt-like" data-like="${esc(it.id)}" aria-pressed="false">${HEART}<span class="gt-count" data-likes></span></button>
            <span class="gt-views" data-views-wrap>${EYE}<span class="gt-count" data-views></span></span>
          </div>
        </div>
      </div>`;
  }

  // ── Slides ────────────────────────────────────────────────────────────
  track.innerHTML = artists.map((a, i) => `
    <article class="spot-slide" id="spot-${a.id}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${artists.length}: ${a.name}">
      <div class="spot-id">
        <img class="spot-avatar" src="${local(a.avatar)}" alt="" loading="${i === 0 ? 'eager' : 'lazy'}">
        ${a.sample ? '<span class="spot-sample">Sample</span>' : ''}
        <h3 class="spot-name">${a.name}</h3>
        <p class="spot-mediums">${a.mediums.join(', ')}</p>
        <p class="spot-bio">${a.bio}</p>
        ${a.links && a.links.length ? `
          <div class="spot-crumbs">
            ${a.links.map(l => {
              const path = l.icon && (BEVO.icons || {})[l.icon];
              const inner = path ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>` : esc(l.label);
              const cls = path ? '' : ' is-text';
              // No url yet (sample artists): the icon shows but isn't a link
              return l.url
                ? `<a class="spot-crumb${cls}" href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${esc(a.name)} on ${esc(l.label)}" title="${esc(l.label)}">${inner}</a>`
                : `<span class="spot-crumb is-off${cls}" role="img" aria-label="${esc(l.label)} (not linked yet)" title="${esc(l.label)}">${inner}</span>`;
            }).join('')}
          </div>` : ''}
      </div>
      ${(w => `<div class="spot-works spot-works-${Math.min(w.length, 3)}" data-seq="${esc(w.map(it => it.id).join(','))}">
        ${w.map(workBox).join('')}
      </div>`)(worksOf(a))}
    </article>`).join('');

  const slides = [...track.querySelectorAll('.spot-slide')];
  if (listMode) {
    // Artists page: no carousel. Jump to the artist named in the link (#spot-bevo-rey)
    const t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) requestAnimationFrame(() => t.scrollIntoView());
    return;
  }

  // ── Navigation ────────────────────────────────────────────────────────
  if (namesEl && slides.length > 1) {
    namesEl.innerHTML = artists.map((a, i) =>
      `<button type="button" class="spot-name-btn" data-i="${i}">${a.name}</button>`).join('');
    namesEl.querySelectorAll('button').forEach(b =>
      b.addEventListener('click', () => go(+b.dataset.i)));
  }

  if (slides.length < 2) [controls, sidePrev, sideNext].forEach(el => el && (el.hidden = true));

  let current = 0;

  // Size the track to the slide in view, so short slides don't leave a gap
  function fitHeight() {
    // Phones: the track fits the slide in view. Desktop: CSS makes all slides equal.
    track.style.height = window.matchMedia('(max-width: 900px)').matches
      ? slides[current].offsetHeight + 'px' : '';
  }

  function go(i) {
    const n = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: slides[n].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function update() {
    // whichever slide's left edge is closest to the track's scroll position
    let best = 0, dist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft - track.scrollLeft);
      if (d < dist) { dist = d; best = i; }
    });
    current = best;
    fitHeight();

    if (countEl) countEl.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === slides.length - 1;
    if (sidePrev) sidePrev.disabled = current === 0;
    if (sideNext) sideNext.disabled = current === slides.length - 1;
    if (namesEl) namesEl.querySelectorAll('button').forEach((b, i) => {
      b.classList.toggle('is-active', i === current);
      b.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
  }

  let raf = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  }, { passive: true });

  prevBtn && prevBtn.addEventListener('click', () => go(current - 1));
  nextBtn && nextBtn.addEventListener('click', () => go(current + 1));
  sidePrev && sidePrev.addEventListener('click', () => go(current - 1));
  sideNext && sideNext.addEventListener('click', () => go(current + 1));

  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(current - 1); }
  });

  window.addEventListener('resize', () => { fitHeight(); go(current); });
  window.addEventListener('load', fitHeight);
  update();
})();