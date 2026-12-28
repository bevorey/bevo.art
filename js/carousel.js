/* ─── Hero carousel ───────────────────────────────────────────────────────
   Slides come from BEVO.hero.slides in content.js.
   Images advance on a timer. Videos play once and advance when they end,
   or after `duration` ms if set (looping until then).
   YouTube slides (type 'youtube') play muted behind the text, with no
   controls, and also advance when they end. Their thumbnail shows until
   the video starts.
   Respects prefers-reduced-motion: starts paused, no autoplay.
──────────────────────────────────────────────────────────────────────── */

(function () {
  const stage    = document.getElementById('hero-carousel');
  const controls = document.getElementById('hero-controls');
  if (!stage || !window.BEVO || !BEVO.hero) return;

  const slides   = BEVO.hero.slides || [];
  const interval = BEVO.hero.interval || 7000;
  if (!slides.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = -1;
  let timer   = null;
  let paused  = reduceMotion;
  let bars = [], caption = null, pauseBtn = null;

  // ── Build slides ──────────────────────────────────────────────────────
  const items = slides.map((s, idx) => {
    const el = document.createElement('div');
    el.className = 'hero-slide';
    if (s.position)    el.style.setProperty('--pos', s.position);
    if (s.dim != null) el.style.setProperty('--dim', s.dim);

    const isVideo = s.type === 'video';
    const isYT = s.type === 'youtube' && !!s.id;
    let media, yt = null;

    if (isYT) {
      // Thumbnail first, then the muted player fades in over it once it plays
      media = document.createElement('img');
      media.alt = '';
      media.decoding = 'async';
      const frame = document.createElement('iframe');
      frame.className = 'hero-yt';
      frame.title = s.title || 'Video';
      frame.setAttribute('aria-hidden', 'true');
      frame.tabIndex = -1;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture';
      frame.dataset.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(s.id)
        + '?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3&fs=0&enablejsapi=1'
        + '&origin=' + encodeURIComponent(location.origin)
        + (s.duration || slides.length === 1 ? '&loop=1&playlist=' + encodeURIComponent(s.id) : '');
      el.classList.add('hero-slide-yt');
      yt = { frame, ready: false, playing: false };
    } else if (isVideo) {
      media = document.createElement('video');
      media.muted = true;
      media.playsInline = true;
      media.setAttribute('muted', '');
      media.setAttribute('playsinline', '');
      media.preload = 'none';
      media.loop = slides.length === 1 || !!s.duration;
      if (s.poster) media.poster = s.poster;

      media.addEventListener('ended', () => {
        if (idx === current && !paused) go(current + 1);
      });
      media.addEventListener('timeupdate', () => {
        if (idx !== current || s.duration || !media.duration || !bars[idx]) return;
        bars[idx].querySelector('.hero-dot-fill').style.transform =
          `scaleX(${media.currentTime / media.duration})`;
      });
    } else {
      media = document.createElement('img');
      media.alt = '';
      media.decoding = 'async';
    }

    media.className = 'hero-slide-media';
    media.dataset.src = isYT
      ? (s.poster || `https://i.ytimg.com/vi/${encodeURIComponent(s.id)}/maxresdefault.jpg`)
      : s.src;
    el.appendChild(media);
    if (yt) el.appendChild(yt.frame);
    stage.appendChild(el);
    return { el, media, slide: s, isVideo: isVideo || isYT, yt, idx };
  });

  // ── YouTube: talk to the player without loading YouTube's script ──────
  const ytCmd = (it, func, args = []) => {
    if (it.yt && it.yt.frame.contentWindow) {
      it.yt.frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
    }
  };
  window.addEventListener('message', e => {
    if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
    let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (_) { return; }
    const it = items.find(x => x.yt && x.yt.frame.contentWindow === e.source);
    if (!it || !d) return;
    const info = d.info || {};
    if (d.event === 'onReady') {
      it.yt.ready = true;
      if (it.idx !== current || paused) ytCmd(it, 'pauseVideo');
    }
    if (typeof info.playerState === 'number') {
      if (info.playerState === 1) { it.yt.playing = true; it.el.classList.add('is-playing'); }
      if (info.playerState === 0 && it.idx === current && !paused && !it.slide.duration) go(current + 1);
    }
    if (it.idx === current && !it.slide.duration && info.currentTime != null && it.yt.duration && bars[it.idx]) {
      bars[it.idx].querySelector('.hero-dot-fill').style.transform = `scaleX(${Math.min(1, info.currentTime / it.yt.duration)})`;
    }
    if (info.duration) it.yt.duration = info.duration;
  });
  // Ask the player to send its state once it has loaded
  const ytListen = it => it.yt.frame.addEventListener('load', () => {
    it.yt.frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: it.idx, channel: 'widget' }), '*');
  });

  const media = it => ({
    play:  () => it.yt ? (ytCmd(it, 'playVideo'), Promise.resolve()) : it.media.play(),
    pause: () => it.yt ? ytCmd(it, 'pauseVideo') : it.media.pause(),
    rewind: () => it.yt ? ytCmd(it, 'seekTo', [0, true]) : (it.media.currentTime = 0),
  });

  // ── Controls ──────────────────────────────────────────────────────────
  if (controls && items.length > 1) {
    controls.innerHTML = `
      <button type="button" class="hero-pause"></button>
      <div class="hero-dots">
        ${items.map((it, i) => `
          <button type="button" class="hero-dot" aria-label="Show ${it.slide.title || 'slide ' + (i + 1)}">
            <span class="hero-dot-fill"></span>
          </button>`).join('')}
      </div>
      <p class="hero-caption"></p>`;

    pauseBtn = controls.querySelector('.hero-pause');
    caption  = controls.querySelector('.hero-caption');
    bars     = [...controls.querySelectorAll('.hero-dot')];

    bars.forEach((b, i) => b.addEventListener('click', () => go(i)));
    pauseBtn.addEventListener('click', () => setPaused(!paused));
  }

  // ── Core ──────────────────────────────────────────────────────────────
  function load(it, now) {
    if (it.media.dataset.src) {
      it.media.src = it.media.dataset.src;
      delete it.media.dataset.src;
    }
    // The player itself only loads when its slide comes up and the slideshow is playing
    if (it.yt && now && it.yt.frame.dataset.src && !paused) {
      ytListen(it);
      it.yt.frame.src = it.yt.frame.dataset.src;
      delete it.yt.frame.dataset.src;
    }
  }

  function go(n) {
    const next = ((n % items.length) + items.length) % items.length;
    if (next === current) return;

    const prev = items[current];
    current = next;
    const it = items[current];

    load(it, true);
    load(items[(current + 1) % items.length]); // warm up the next slide

    it.el.classList.add('is-active');
    if (prev) {
      prev.el.classList.remove('is-active');
      if (prev.isVideo) {
        setTimeout(() => { if (items[current] !== prev) media(prev).pause(); }, 1500);
      }
    }

    if (it.isVideo) {
      if (prev) media(it).rewind();
      // If the browser blocks autoplay, fall back to a timer
      if (!paused) media(it).play().catch(() => advanceLater(interval));
      // A YouTube slide that never starts (blocked, offline) moves on after a while
      if (it.yt && !paused) {
        clearTimeout(it.yt.watch);
        it.yt.watch = setTimeout(() => { if (items[current] === it && !it.yt.playing && !paused) go(current + 1); }, 12000);
      }
    }

    render();
    schedule();
  }

  function advanceLater(ms) {
    clearTimeout(timer);
    timer = setTimeout(() => go(current + 1), ms);
  }

  function schedule() {
    clearTimeout(timer);
    if (paused || items.length < 2) return;
    const it = items[current];
    if (it.isVideo && !it.slide.duration) return; // 'ended' advances it
    advanceLater(it.slide.duration || interval);
  }

  function setPaused(p) {
    paused = p;
    const it = items[current];
    if (!p) load(it, true);
    if (it.isVideo) p ? media(it).pause() : media(it).play().catch(() => {});
    render();
    if (!p) restartBar();
    schedule();
  }

  function restartBar() {
    const bar = bars[current];
    if (!bar || !bar.classList.contains('is-timed')) return;
    bar.classList.remove('is-timed');
    void bar.offsetWidth; // restart the CSS animation
    bar.classList.add('is-timed');
  }

  function render() {
    if (!bars.length) return;
    const it = items[current];

    bars.forEach((b, i) => {
      b.classList.toggle('is-active', i === current);
      b.setAttribute('aria-current', i === current ? 'true' : 'false');
      b.querySelector('.hero-dot-fill').style.transform = '';
    });

    const bar = bars[current];
    bar.classList.toggle('is-timed', !(it.isVideo && !it.slide.duration));
    bar.style.setProperty('--dur', (it.slide.duration || interval) + 'ms');

    caption.textContent = [it.slide.title, it.slide.meta].filter(Boolean).join(', ');
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    controls.classList.toggle('is-paused', paused);
  }

  // Stop everything while the tab is hidden
  document.addEventListener('visibilitychange', () => {
    const it = items[current];
    if (document.hidden) {
      clearTimeout(timer);
      if (it.isVideo) media(it).pause();
    } else if (!paused) {
      if (it.isVideo) media(it).play().catch(() => {});
      restartBar();
      schedule();
    }
  });

  go(0);
})();