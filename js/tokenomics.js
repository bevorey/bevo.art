/* ─── Tokenomics: maths and interactive charts ────────────────────────────
   Everything is calculated from BEVO.token in content.js, using the same
   pool formula as whitepaper v2.4 (a full-range pool: BEVO × BNB stays
   constant, before fees). Used by the landing page and the Token page.

   BEVO_TOKENOMICS.allocationBar(el)  where the 7.77M goes
   BEVO_TOKENOMICS.burnCalc(el)       one yearly release at a chosen price
   BEVO_TOKENOMICS.poolCurve(el)      buying from the launch pool
   BEVO_TOKENOMICS.schedule(el)       release timeline, with exchange purchases
──────────────────────────────────────────────────────────────────────── */

(function () {
  if (!window.BEVO || !BEVO.token) return;
  const T = BEVO.token;
  const SVGNS = 'http://www.w3.org/2000/svg';

  // ── Formatting ────────────────────────────────────────────────────────
  const int = n => Math.round(n).toLocaleString('en-US');
  const short = n => {
    if (n >= 1e6) return (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 2).replace(/\.?0+$/, '') + 'M';
    if (n >= 1e3) return Math.round(n / 1e3) + 'k';
    return String(Math.round(n));
  };
  const pct = (n, d = 1) => (n * 100).toFixed(d) + '%';
  const mult = n => (n < 10 ? n.toFixed(n < 2 ? 2 : 1) : Math.round(n)).toString().replace(/\.0$/, '') + 'x';
  const bnb = n => (n < 0.01 ? n.toPrecision(2) : n.toFixed(n < 1 ? 3 : 2)) + ' BNB';

  // ── Maths ─────────────────────────────────────────────────────────────
  const M = {
    // Buying `bought` BEVO from a pool of x BEVO and y BNB
    buy(bought, x = T.launchPool.bevo, y = T.launchPool.bnb) {
      const k = x * y;
      const paid = k / (x - bought) - y;
      const priceAfter = k / Math.pow(x - bought, 2);
      const quoted = y / x;
      return { paid, multiple: priceAfter / quoted, extraCost: bought ? (paid / bought) / quoted - 1 : 0 };
    },
    // One yearly release when the price is `m` times launch
    release(m) {
      const price = T.openingPrice * m;
      const added = Math.min(T.release.bevo, T.release.bnb / price);
      const burned = T.release.bevo - added;
      const left = T.maxSupply - burned;
      return { added, burned, left, cut: burned / T.maxSupply, bnbAdded: added * price };
    },
    // Events for an exchange purchase of n million at month 9
    schedule(n) {
      const ev = [{ month: 0, add: T.launchPool.bevo, kind: 'initial', label: 'Initial offering' }];
      if (n > 0) ev.push({ month: 9, add: n * 1e6, kind: 'exchange', label: `Exchange buys ${n}M` });
      const names = ['First', 'Second', 'Third'];
      for (let i = 0; i < T.release.count; i++) {
        ev.push({ month: 12 * (i + 1) + 12 * n, add: T.release.bevo, kind: 'liquidity', label: `${names[i]} liquidity release` });
      }
      let run = 0;
      ev.forEach(e => { run += e.add; e.total = run; });
      return ev;
    },
  };

  const colorOf = key => (T.allocation.find(a => a.key === key) || {}).color || 'currentColor';

  function svg(tag, attrs = {}, parent) {
    const el = document.createElementNS(SVGNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  let uid = 0;
  const id = p => `tk-${p}-${++uid}`;

  // ── 1. Allocation bar ─────────────────────────────────────────────────
  function allocationBar(el) {
    const total = T.maxSupply;
    el.classList.add('tk-alloc');
    el.innerHTML = `
      <div class="tk-alloc-bar" role="list">
        ${T.allocation.map(a => `
          <button type="button" class="tk-alloc-seg" role="listitem" data-key="${a.key}"
            style="flex-grow:${a.bevo};--seg:${a.color}"
            aria-label="${a.label}: ${int(a.bevo)} BEVO, ${pct(a.bevo / total)}. ${a.terms}"></button>`).join('')}
      </div>
      <div class="tk-alloc-labels">
        ${T.allocation.map(a => `
          <div class="tk-alloc-label" data-key="${a.key}">
            <span class="tk-key" style="--seg:${a.color}"></span>
            <span class="tk-alloc-name">${a.label}</span>
            <span class="tk-alloc-num">${short(a.bevo)} <span>${pct(a.bevo / total)}</span></span>
          </div>`).join('')}
      </div>
      <p class="tk-alloc-terms" aria-live="polite"></p>`;

    const terms = el.querySelector('.tk-alloc-terms');
    const segs = [...el.querySelectorAll('[data-key]')];
    const idle = `All ${int(total)} BEVO were minted once. Nothing can be added on top. Tap or hover a part for its terms.`;
    terms.textContent = idle;

    function show(key) {
      segs.forEach(s => s.classList.toggle('is-dim', key && s.dataset.key !== key));
      const a = T.allocation.find(x => x.key === key);
      terms.innerHTML = a ? `<strong>${a.label}, ${int(a.bevo)} BEVO.</strong> ${a.terms}` : idle;
    }
    el.querySelectorAll('.tk-alloc-seg').forEach(b => {
      b.addEventListener('pointerenter', () => show(b.dataset.key));
      b.addEventListener('focus', () => show(b.dataset.key));
      b.addEventListener('click', () => show(b.dataset.key));
    });
    el.addEventListener('pointerleave', () => show(null));
    el.addEventListener('focusout', e => { if (!el.contains(e.relatedTarget)) show(null); });
  }

  // ── 2. Burn calculator ────────────────────────────────────────────────
  function burnCalc(el) {
    const sid = id('burn');
    el.classList.add('tk-burn');
    el.innerHTML = `
      <div class="tk-control">
        <label for="${sid}">BEVO price at the release <output class="tk-out" for="${sid}"></output></label>
        <input type="range" id="${sid}" min="1" max="10" step="0.5" value="5">
        <div class="tk-range-ends"><span>Launch price</span><span>10x launch</span></div>
      </div>
      <div class="tk-split" aria-hidden="true">
        <div class="tk-split-added"></div>
        <div class="tk-split-burned"></div>
      </div>
      <div class="tk-split-legend">
        <span><span class="tk-key" style="--seg:${colorOf('liquidity')}"></span>Added to the pool</span>
        <span><span class="tk-key tk-key-burn"></span>Burned for good</span>
      </div>
      <dl class="tk-figures">
        <div><dt>BEVO added with 1 BNB</dt><dd data-f="added"></dd></div>
        <div><dt>BEVO burned</dt><dd data-f="burned"></dd></div>
        <div><dt>Total supply left</dt><dd data-f="left"></dd></div>
        <div><dt>A 100,000 BEVO holder's share</dt><dd data-f="share"></dd></div>
      </dl>
      <p class="tk-note">One release of 1M BEVO. The burn does not move the pool price by itself; what the price does next depends on demand.</p>`;

    const input = el.querySelector('input');
    const out = el.querySelector('output');
    const added = el.querySelector('.tk-split-added');
    const burned = el.querySelector('.tk-split-burned');
    const f = k => el.querySelector(`[data-f="${k}"]`);

    function render() {
      const m = +input.value;
      const r = M.release(m);
      out.textContent = mult(m);
      input.setAttribute('aria-valuetext', `${mult(m)} launch price: ${int(r.burned)} BEVO burned`);
      added.style.flexGrow = r.added;
      burned.style.flexGrow = r.burned;
      burned.hidden = r.burned < 1;
      f('added').textContent = int(r.added);
      f('burned').textContent = int(r.burned);
      f('left').textContent = `${int(r.left)} (${r.cut ? '\u2212' + pct(r.cut) : 'no change'})`;
      f('share').textContent = `${pct(1e5 / T.maxSupply, 2)} \u2192 ${pct(1e5 / r.left, 2)}`;
    }
    input.addEventListener('input', render);
    render();
  }

  // ── Shared line-chart frame ───────────────────────────────────────────
  // Drawn at the container's real width, so axis text stays a readable size
  function frame(el, { h = 280, pad = { t: 16, r: 16, b: 36, l: 48 } } = {}) {
    const w = Math.max(300, Math.round(el.clientWidth || 640));
    h = Math.round(Math.min(h, Math.max(200, w * 0.5)));
    const s = svg('svg', { viewBox: `0 0 ${w} ${h}`, class: 'tk-chart', role: 'img' });
    el.appendChild(s);
    return { s, w, h, pad, iw: w - pad.l - pad.r, ih: h - pad.t - pad.b };
  }

  // ── 3. Launch pool curve ──────────────────────────────────────────────
  function poolCurve(el) {
    const MAX = 750000;
    const sid = id('pool');
    el.classList.add('tk-pool');
    el.innerHTML = `
      <div class="tk-control">
        <label for="${sid}">Total bought from the launch pool <output class="tk-out" for="${sid}"></output></label>
        <input type="range" id="${sid}" min="0" max="${MAX}" step="10000" value="250000">
      </div>
      <div class="tk-chart-wrap"></div>
      <dl class="tk-figures tk-figures-3">
        <div><dt>Total BNB paid</dt><dd data-f="paid"></dd></div>
        <div><dt>Price afterwards</dt><dd data-f="mult"></dd></div>
        <div><dt>Share of the pool bought</dt><dd data-f="share"></dd></div>
      </dl>
      <p class="tk-note">The launch pool holds ${int(T.launchPool.bevo)} BEVO and ${T.launchPool.bnb} BNB. Assumes no one sells, before fees. Selling moves the price back down the same way.</p>`;

    const input = el.querySelector('input');
    const out = el.querySelector('output');
    const wrap = el.querySelector('.tk-chart-wrap');
    const F = frame(wrap);
    const { s, pad, iw, ih } = F;
    const YMAX = 16;
    const x = v => pad.l + (v / MAX) * iw;
    const y = v => pad.t + ih - ((v - 1) / (YMAX - 1)) * ih;
    s.setAttribute('aria-label', 'Price after buying, as a multiple of launch price, rising from 1x to 16x as 750,000 BEVO are bought');

    // grid + axes
    [1, 4, 8, 12, 16].forEach(v => {
      svg('line', { x1: pad.l, x2: pad.l + iw, y1: y(v), y2: y(v), class: 'tk-grid' }, s);
      svg('text', { x: pad.l - 8, y: y(v) + 4, class: 'tk-axis', 'text-anchor': 'end' }, s).textContent = v + 'x';
    });
    [0, 250000, 500000, 750000].forEach(v => {
      svg('text', { x: x(v), y: pad.t + ih + 22, class: 'tk-axis', 'text-anchor': v === 0 ? 'start' : v === MAX ? 'end' : 'middle' }, s).textContent = v ? short(v) : '0';
    });

    // curve
    let d = '';
    for (let v = 0; v <= MAX; v += 5000) d += (v ? 'L' : 'M') + x(v).toFixed(1) + ' ' + y(M.buy(v).multiple).toFixed(1);
    svg('path', { d, class: 'tk-line', stroke: colorOf('initial') }, s);

    // marker + crosshair
    const vline = svg('line', { y1: pad.t, y2: pad.t + ih, class: 'tk-cross' }, s);
    const dot = svg('circle', { r: 6, class: 'tk-dot', fill: colorOf('initial') }, s);
    const hit = svg('rect', { x: pad.l, y: pad.t, width: iw, height: ih, class: 'tk-hit' }, s);

    function render() {
      const v = +input.value;
      const r = M.buy(v);
      out.textContent = int(v) + ' BEVO';
      input.setAttribute('aria-valuetext', `${int(v)} BEVO: ${bnb(r.paid)} paid, price ${mult(r.multiple)} launch`);
      vline.setAttribute('x1', x(v)); vline.setAttribute('x2', x(v));
      dot.setAttribute('cx', x(v)); dot.setAttribute('cy', y(r.multiple));
      el.querySelector('[data-f="paid"]').textContent = bnb(r.paid);
      el.querySelector('[data-f="mult"]').textContent = mult(r.multiple) + ' launch';
      el.querySelector('[data-f="share"]').textContent = pct(v / T.launchPool.bevo, 0);
    }
    function fromPointer(e) {
      const rect = s.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * F.w;
      const v = Math.max(0, Math.min(MAX, ((px - pad.l) / iw) * MAX));
      input.value = Math.round(v / 10000) * 10000;
      render();
    }
    hit.addEventListener('pointermove', fromPointer);
    hit.addEventListener('pointerdown', fromPointer);
    input.addEventListener('input', render);
    render();
  }

  // ── 4. Release schedule ───────────────────────────────────────────────
  function schedule(el) {
    el.classList.add('tk-sched');
    el.innerHTML = `
      <div class="tk-toggle" role="group" aria-label="Exchange purchase at month 9">
        <span class="tk-toggle-label">If an exchange buys at month 9</span>
        ${[0, 1, 2, 3].map(n => `<button type="button" data-n="${n}" aria-pressed="${n === 0}">${n ? n + 'M' : 'Nothing'}</button>`).join('')}
      </div>
      <div class="tk-chart-wrap"></div>
      <div class="tk-split-legend">
        <span><span class="tk-key" style="--seg:${colorOf('initial')}"></span>Initial offering</span>
        <span><span class="tk-key" style="--seg:${colorOf('exchange')}"></span>Exchange purchase</span>
        <span><span class="tk-key" style="--seg:${colorOf('liquidity')}"></span>Yearly liquidity release</span>
      </div>
      <ol class="tk-events" aria-live="polite"></ol>
      <p class="tk-note">Totals count burned BEVO as released, so they are maximums. Each 1M an exchange buys moves the remaining releases back a year. New dates are published before any tokens move. The ${short(T.allocation.find(a => a.key === 'dev').bevo)} development fund is separate.</p>`;

    const wrap = el.querySelector('.tk-chart-wrap');
    const list = el.querySelector('.tk-events');
    const F = frame(wrap, { h: 260 });
    const { s, pad, iw, ih } = F;
    const XMAX = 72, YMAX = 7e6;
    const x = m => pad.l + (m / XMAX) * iw;
    const y = v => pad.t + ih - (v / YMAX) * ih;

    [0, 1e6, 2e6, 3e6, 4e6, 5e6, 6e6, 7e6].forEach(v => {
      svg('line', { x1: pad.l, x2: pad.l + iw, y1: y(v), y2: y(v), class: v === 4e6 ? 'tk-grid tk-grid-mark' : 'tk-grid' }, s);
      if (v % 2e6 === 0 || v === 7e6) svg('text', { x: pad.l - 8, y: y(v) + 4, class: 'tk-axis', 'text-anchor': 'end' }, s).textContent = v ? short(v) : '0';
    });
    [0, 12, 24, 36, 48, 60, 72].forEach(m => {
      svg('text', { x: x(m), y: pad.t + ih + 22, class: 'tk-axis', 'text-anchor': m === 0 ? 'start' : m === XMAX ? 'end' : 'middle' }, s).textContent = m ? `M${m}` : 'Launch';
    });
    svg('text', { x: pad.l + iw - 4, y: y(4e6) - 6, class: 'tk-axis', 'text-anchor': 'end' }, s).textContent = '4M planned by month 36';

    const step = svg('path', { class: 'tk-line tk-step' }, s);
    const dots = svg('g', {}, s);

    function render(n) {
      const ev = M.schedule(n);
      let d = `M${x(0)} ${y(0)}`;
      ev.forEach(e => { d += `L${x(e.month)} ${y(e.total - e.add)}L${x(e.month)} ${y(e.total)}`; });
      d += `L${x(XMAX)} ${y(ev[ev.length - 1].total)}`;
      step.setAttribute('d', d);
      dots.innerHTML = '';
      ev.forEach(e => {
        const c = svg('circle', { cx: x(e.month), cy: y(e.total), r: 6, class: 'tk-dot', fill: colorOf(e.kind), tabindex: 0 }, dots);
        svg('title', {}, c).textContent = `${e.month ? 'Month ' + e.month : 'Launch'}: ${e.label}, running total ${short(e.total)}`;
      });
      s.setAttribute('aria-label', `Running total of BEVO released: ${ev.map(e => `${e.month ? 'month ' + e.month : 'launch'} ${short(e.total)}`).join(', ')}`);
      list.innerHTML = ev.map(e => `
        <li><span class="tk-key" style="--seg:${colorOf(e.kind)}"></span>
          <span class="tk-ev-when">${e.month ? 'Month ' + e.month : 'Launch'}</span>
          <span class="tk-ev-what">${e.label}</span>
          <span class="tk-ev-total">${short(e.total)}</span></li>`).join('');
      el.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.n === n)));
    }
    el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => render(+b.dataset.n)));
    render(0);
  }

  window.BEVO_TOKENOMICS = { allocationBar, burnCalc, poolCurve, schedule, math: M, fmt: { int, short, pct, mult, bnb } };
})();
