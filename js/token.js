/* ─── $BEVO token: landing summary and full Token page ────────────────────
   Renders from BEVO.token in content.js (whitepaper v2.4).
   <div id="token-block" data-mode="compact">  landing page summary
   <div id="token-block" data-mode="full">     pages/token.html
   The Buy button, live badge and Market charts appear only when token.poolLive is true.
──────────────────────────────────────────────────────────────────────── */

(function () {
  const el = document.getElementById('token-block');
  if (!el || !window.BEVO || !BEVO.token) return;

  const T = BEVO.token;
  const TK = window.BEVO_TOKENOMICS;
  const F = TK.fmt;
  const ROOT = window.BEVO_ROOT || '';
  const local = p => (!p || /^(https?:)?\/\//.test(p) || p.startsWith('/') ? p : ROOT + p);
  const full = el.dataset.mode === 'full';
  const ca = T.contractAddress;
  const wp = local(BEVO.site && BEVO.site.whitepaper);
  const tokenPage = local(BEVO.site && BEVO.site.tokenPage);
  const short = a => a.slice(0, 6) + '\u2026' + a.slice(-4);


  // ── Coin illustration ─────────────────────────────────────────────────
  // The BEVO coin, with an engraved inscription and reeded edge around it.
  const R = 176, C = 2 * Math.PI * R;
  const inscription = `${F.int(T.maxSupply)} BEVO \u00b7 FIXED SUPPLY \u00b7 ZERO TAX \u00b7 BSC \u00b7 `;
  const ticks = Array.from({ length: 96 }, (_, i) => {
    const a = (i / 96) * 2 * Math.PI, r1 = 152, r2 = i % 8 === 0 ? 162 : 158;
    return `<line x1="${(200 + r1 * Math.cos(a)).toFixed(1)}" y1="${(200 + r1 * Math.sin(a)).toFixed(1)}" x2="${(200 + r2 * Math.cos(a)).toFixed(1)}" y2="${(200 + r2 * Math.sin(a)).toFixed(1)}"/>`;
  }).join('');
  const coin = `
    <figure class="tk-coin" aria-hidden="true">
      <div class="tk-coin-texture" style="background-image:url('${local('images/tribal-pattern.jpg')}')"></div>
      <div class="tk-coin-halo"></div>
      <svg class="tk-coin-rings" viewBox="0 0 400 400">
        <defs><path id="tk-coin-arc" d="M200,200 m-${R},0 a${R},${R} 0 1,1 ${2 * R},0 a${R},${R} 0 1,1 -${2 * R},0"/></defs>
        <circle class="tk-coin-orbit" cx="200" cy="200" r="196"/>
        <g class="tk-coin-ticks">${ticks}</g>
        <g class="tk-coin-spin">
          <text class="tk-coin-text"><textPath href="#tk-coin-arc" textLength="${(C - 8).toFixed(0)}" lengthAdjust="spacing">${inscription}${inscription}</textPath></text>
        </g>
        <g class="tk-coin-travel"><circle class="tk-coin-dot" cx="200" cy="4" r="3.5"/></g>
      </svg>
      <div class="tk-coin-face">
        <img src="${local('images/bevo-coin.png')}" alt="" width="640" height="640" loading="lazy">
        <span class="tk-coin-shine" style="-webkit-mask-image:url('${local('images/bevo-coin-mark.png')}');mask-image:url('${local('images/bevo-coin-mark.png')}')"></span>
      </div>
    </figure>`;

  // ── Pieces ────────────────────────────────────────────────────────────
  const facts = `
    <dl class="tk-facts">
      <div><dt>Maximum supply</dt><dd>${F.int(T.maxSupply)}</dd><dd class="tk-sub">Fixed, minted once</dd></div>
      <div><dt>Transfer tax</dt><dd>0%</dd><dd class="tk-sub">No fees, no reflections</dd></div>
      <div><dt>Opening price</dt><dd>${T.openingPrice.toFixed(6)}</dd><dd class="tk-sub">BNB per BEVO</dd></div>
      <div><dt>Launch pool</dt><dd>${F.short(T.launchPool.bevo)} + ${T.launchPool.bnb} BNB</dd><dd class="tk-sub">${T.dex}, locked with ${T.lock}</dd></div>
    </dl>`;

  const contract = `
    <div class="tk-contract">
      <span class="tk-contract-label">Contract</span>
      <code class="tk-ca" title="${ca}"><span class="tk-ca-full">${ca}</span><span class="tk-ca-short">${short(ca)}</span></code>
      <button type="button" class="tk-copy" data-copy="${ca}">Copy</button>
      <span class="tk-chain">${T.standard} on ${T.chain}</span>
    </div>`;

  const status = T.poolLive
    ? `<p class="tk-status tk-live"><span class="tk-live-dot" aria-hidden="true"></span>Live and trading on PancakeSwap</p>`
    : `<p class="tk-status"><span class="tk-status-dot" aria-hidden="true"></span>Trading has not opened yet. It opens when the 1M BEVO + 1 BNB launch pool is supplied on ${T.dex}.</p>`;

  const actions = (extra = '') => `
    <div class="tk-actions">
      ${T.poolLive ? `<a href="https://pancakeswap.finance/swap?outputCurrency=${ca}&chain=bsc" target="_blank" rel="noopener" class="btn btn-gold">Buy on PancakeSwap</a>` : ''}
      ${extra}
      <a href="https://bscscan.com/token/${ca}" target="_blank" rel="noopener" class="btn btn-ghost">View on BscScan</a>
      ${wp ? `<a href="${wp}" target="_blank" rel="noopener" class="btn btn-ghost">Whitepaper</a>` : ''}
    </div>`;

  const block = (label, title, body, intro = '') => `
    <section class="tk-block">
      <div class="tk-block-head">
        <p class="section-label">${label}</p>
        <h2 class="tk-block-title">${title}</h2>
        ${intro ? `<p class="tk-block-intro">${intro}</p>` : ''}
      </div>
      ${body}
    </section>`;

  // ── Market: live charts, one at a time ───────────────────────────────
  const M = T.market || {};
  const embedOf = (k, url) => {
    if (!url) return '';
    if (k === 'dexscreener') return url + (url.includes('?') ? '&' : '?')
      // DexScreener's chart collapses when its trades panel is switched off, so keep its normal chart + trades layout
      + 'embed=1&loadChartSettings=0&info=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=1&chartType=usd&interval=60';
    if (k === 'geckoterminal') return url + (url.includes('?') ? '&' : '?')
      + 'embed=1&info=0&swaps=0&grayscale=0&light_chart=0&chart_type=price&resolution=1h';
    return url;
  };
  const charts = ['geckoterminal', 'dexscreener'].filter(k => M[k] && M[k].url);
  const market = T.poolLive && charts.length ? `
    <section class="tk-block tk-market" id="market">
      <div class="tk-block-head">
        <p class="section-label">Market</p>
        <h2 class="tk-block-title">Live charts</h2>
      </div>
      <div class="tk-market-tabs" role="tablist" aria-label="Chart source">
        ${charts.map((k, i) => `<button type="button" role="tab" class="tk-market-tab" data-chart="${k}" aria-selected="${i === 0}">${M[k].label}<span>${M[k].pool}</span></button>`).join('')}
      </div>
      <div class="tk-market-frame" data-showing="${charts[0]}">
        ${charts.map((k, i) => `<iframe class="tk-market-chart" data-chart="${k}" title="${T.symbol} chart on ${M[k].label}" loading="lazy"
            ${i === 0 ? `src="${embedOf(k, M[k].url)}"` : `data-src="${embedOf(k, M[k].url)}" hidden`}></iframe>`).join('')}
      </div>
      <p class="tk-market-links">${charts.map(k => `<a href="${M[k].url}" target="_blank" rel="noopener">Open on ${M[k].label}</a>`).join('')}</p>
    </section>` : '';

  const risk = `<p class="tk-risk">BEVO can lose some or all of its value. ${T.disclaimer}</p>`;

  // ── Landing: summary ──────────────────────────────────────────────────
  if (!full) {
    el.innerHTML = `
      <div class="section-header tk-hero">
        <div>
          <p class="section-label">For holders and investors</p>
          <h2 class="section-title">${T.symbol}</h2>
          <div class="section-rule"></div>
          <p class="token-lead">A fixed-supply, zero-tax token on ${T.chain}. Supply follows a published plan: locked reserves, yearly releases, and the burn of any BEVO the pool does not need.</p>
          <p class="token-motto">Clean by design. Deflationary by discipline.</p>
        </div>
        ${coin}
      </div>
      ${facts}
      ${contract}
      ${status}
      <div class="tk-pair">
        ${block('Supply', 'Where the 7.77M goes', '<div data-tk="alloc"></div>')}
        ${block('Liquidity policy', 'What a yearly release burns', '<div data-tk="burn"></div>',
          'Each year 1M BEVO unlocks. Up to 1 BNB is added with the BEVO it matches at the current price, and the rest is burned.')}
      </div>
      ${actions((tokenPage ? `<a href="${tokenPage}" class="btn btn-gold">Full tokenomics</a>` : '')
        + (T.poolLive && tokenPage && charts.length ? `<a href="${tokenPage}#market" class="btn btn-ghost">Live chart</a>` : ''))}
      ${risk}`;
  }

  // ── Token page: everything ────────────────────────────────────────────
  else {
    const devTotal = T.devFund.reduce((s, d) => s + d.bevo, 0);
    const statusLabel = { complete: 'Complete', pending: 'Pending', planned: 'Planned' };

    el.innerHTML = `
      <header class="tk-page-head">
        <div class="tk-hero">
          <div>
            <p class="section-label">For holders and investors</p>
            <h1 class="tk-page-title">${T.symbol}</h1>
            <p class="token-lead">${T.name}: a fixed-supply, zero-tax ${T.standard} token on ${T.chain}, traded on ${T.dex}. Every token is accounted for from day one.</p>
            <p class="token-motto">Clean by design. Deflationary by discipline.</p>
          </div>
          ${coin}
        </div>
        ${facts}
        ${contract}
        ${status}
        ${actions()}
        <nav class="tk-toc" aria-label="On this page">
          ${market ? '<a href="#market">Market</a>' : ''}<a href="#supply">Supply</a><a href="#launch">Launch</a><a href="#schedule">Release schedule</a>
          <a href="#burns">Burns</a><a href="#holders">Original holders</a><a href="#locks">Locks</a>
          <a href="#roadmap">Roadmap</a><a href="#risks">Risks</a>
        </nav>
      </header>

      ${market}
      <div id="supply">${block('Supply', 'Where the 7.77M goes', `
        <div data-tk="alloc"></div>
        <details class="tk-details">
          <summary>Development fund breakdown: ${F.int(devTotal)} BEVO</summary>
          <table class="dist-table">
            <thead><tr><th>Category</th><th class="num">BEVO</th><th class="num">Share</th><th class="purpose">What it covers</th></tr></thead>
            <tbody>${T.devFund.map(d => `<tr><td>${d.label}</td><td class="num">${F.int(d.bevo)}</td><td class="num">${F.pct(d.bevo / devTotal)}</td><td class="purpose">${d.covers}</td></tr>`).join('')}</tbody>
          </table>
          <p class="tk-note">Held in a wallet that needs several signatures to spend from. Each payment is recorded publicly.</p>
        </details>`)}</div>

      <div id="launch">${block('Launch', 'Buying from the launch pool', '<div data-tk="pool"></div>',
        `Only 1M BEVO, 12.9% of supply, is offered at launch, with no vesting. The price rises with each purchase, so buying heavily gets expensive fast. That is the anti-bot, anti-whale design.`)}
        <div class="tk-block tk-block-tight">
          <h3 class="tk-subtitle">The pool gets deeper with each release</h3>
          <table class="dist-table tk-depth">
            <thead><tr><th>Stage</th><th>Pool</th><th class="num">Extra cost, 100k BEVO</th></tr></thead>
            <tbody>${[1, 2, 3, 4].map((n, i) => `<tr><td>${['At launch', 'After first release', 'After second release', 'After third release'][i]}</td><td>${n}M BEVO + ${n} BNB</td><td class="num">${F.pct(TK.math.buy(1e5, n * 1e6, n).extraCost)}</td></tr>`).join('')}</tbody>
          </table>
          <p class="tk-note">Extra cost is the average price paid above the quoted price, before fees, with the price held at launch level.</p>
        </div>
      </div>

      <div id="schedule">${block('Release schedule', 'When new BEVO reaches the market', '<div data-tk="schedule"></div>',
        'Launch puts 1M BEVO on PancakeSwap, then 1M is released each year. The 3M exchange reserve unlocks at month 9; if an exchange buys from it, that purchase goes first and the yearly releases move back.')}</div>

      <div id="burns">${block('Liquidity policy', 'What a yearly release burns', '<div data-tk="burn"></div>',
        'The higher the price at a release, the less BEVO 1 BNB matches, so the more is burned. Burned BEVO is destroyed permanently.')}</div>

      <div id="holders">${block('Original holders', 'For holders of the original BEVO', `
        <div class="tk-holders">
          <div>
            <h3 class="tk-subtitle">Two stages</h3>
            <ol class="tk-steps">
              <li><strong>First stage</strong> from the development fund, including its marketing allocation.</li>
              <li><strong>Second stage</strong> from one of the 3M reserves, once its lock ends.</li>
            </ol>
            <p class="tk-note">Both come from supply already counted in the 7.77M. Approved holders share each stage's fixed amount in proportion to the eligible original BEVO they hold.</p>
          </div>
          <div>
            <h3 class="tk-subtitle">Wallet vetting</h3>
            <ol class="tk-steps">
              <li>Submit your wallet through the online form.</li>
              <li>The project checks it against public blockchain data for both original contracts.</li>
              <li>Wallets that pass are approved. Wallets linked to the 2023 exploit are excluded.</li>
            </ol>
            ${T.holderForm
              ? `<a href="${T.holderForm}" target="_blank" rel="noopener" class="btn btn-gold">Submit your wallet</a>`
              : `<p class="tk-note">The form, balance cutoff date, deadline and proof of ownership will be published here.</p>`}
          </div>
        </div>
        <p class="tk-warning"><strong>BEVO will never ask for your private key or seed phrase.</strong> Use only the form linked from bevo.art.</p>`,
        `The original contract was exploited by a flash loan attack in January 2023. The new contract has no transfer tax, no reflection or deliver function, and a fixed supply, so that attack is not possible.`)}</div>

      <div id="locks">${block('Locks', 'What is locked, and for how long', `
        <table class="dist-table">
          <thead><tr><th>What is locked</th><th>Starts</th><th>First lock</th><th class="purpose">When the lock ends</th></tr></thead>
          <tbody>${T.locks.map(l => `<tr><td>${l.what}</td><td>${l.starts}</td><td>${l.first}</td><td class="purpose">${l.then}</td></tr>`).join('')}</tbody>
        </table>
        <p class="tk-note">Locks are held with ${T.lock}, a third-party lock service, one term at a time. Relocking is the plan, but an existing lock does not enforce it. ${T.audit ? `<a href="${T.audit}" target="_blank" rel="noopener">Read the audit report</a>.` : 'The independent audit will be published before public launch.'}</p>`)}</div>

      <div id="roadmap">${block('Roadmap', 'Where things stand', `
        <ol class="tk-roadmap">
          ${T.roadmap.map(r => `
            <li class="is-${r.status}">
              <span class="tk-rm-stage">${r.stage}</span>
              <span class="tk-rm-text">${r.milestone}</span>
              <span class="tk-rm-status">${statusLabel[r.status]}</span>
            </li>`).join('')}
        </ol>`)}</div>

      <div id="risks">${block('Risks', 'Read this before you buy', `
        <ul class="tk-risks">${T.risks.map(r => `<li><strong>${r.title}.</strong> ${r.text}</li>`).join('')}</ul>
        <p class="tk-risk">${T.disclaimer}</p>`,
        'BEVO can lose some or all of its value. The liquidity policy aims for a deeper market and does not guarantee or defend any price.')}</div>`;
  }

  // ── Charts ────────────────────────────────────────────────────────────
  const mount = (k, fn) => el.querySelectorAll(`[data-tk="${k}"]`).forEach(n => fn(n));
  mount('alloc', TK.allocationBar);
  mount('burn', TK.burnCalc);
  mount('pool', TK.poolCurve);
  mount('schedule', TK.schedule);

  // ── Chart tabs: load each chart the first time it is shown ───────────
  el.querySelectorAll('.tk-market-tab').forEach(tab => tab.addEventListener('click', () => {
    el.querySelectorAll('.tk-market-tab').forEach(t => t.setAttribute('aria-selected', String(t === tab)));
    el.querySelectorAll('iframe.tk-market-chart').forEach(f => {
      const on = f.dataset.chart === tab.dataset.chart;
      if (on && f.dataset.src) { f.src = f.dataset.src; delete f.dataset.src; }
      f.hidden = !on;
    });
    el.querySelector('.tk-market-frame').dataset.showing = tab.dataset.chart;
  }));

  // ── Copy contract ─────────────────────────────────────────────────────
  el.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      b.textContent = 'Copied';
    } catch {
      b.textContent = 'Select and copy';
    }
    setTimeout(() => (b.textContent = 'Copy'), 2000);
  }));
})();