/* ─── Page sections ───────────────────────────────────────────────────────
   Fills Open Stage, the message from Bevo and the footer
   from content.js. Edit content.js, not this file, to change what shows.
──────────────────────────────────────────────────────────────────────── */

(function () {
  if (!window.BEVO) return;
  const B = BEVO;
  const $ = id => document.getElementById(id);

  // ── Open Stage ────────────────────────────────────────────────────────
  if (B.openStage) {
    if ($('stage-intro-text')) {
      $('stage-intro-text').innerHTML = B.openStage.intro.map(p => `<p>${p}</p>`).join('');
    }
    if ($('stage-steps')) {
      const full = $('stage-steps').dataset.detail === 'true';
      $('stage-steps').innerHTML = B.openStage.steps.map(s => `
        <li class="stage-step">
          <div>
            <h3>${s.title}</h3>
            <p>${full && s.detail ? s.detail : s.text}</p>
          </div>
        </li>`).join('');
    }
    if ($('stage-status')) $('stage-status').textContent = B.openStage.status;
    const r = B.openStage.reach;
    if ($('stage-reach') && r) {
      if ($('stage-page-intro')) $('stage-page-intro').innerHTML = r.intro.map(p => `<p>${p}</p>`).join('');
      // Coin in the middle, one tile per platform in each corner
      const spots = [[70, 70], [410, 70], [70, 350], [410, 350]];
      const curve = ([x, y]) => `M240 210 C ${x < 240 ? 180 : 300} 210, ${x} ${y < 210 ? 150 : 270}, ${x} ${y}`;
      $('stage-reach').innerHTML = `
        <svg viewBox="0 0 480 420" role="img" aria-label="${r.label}: ${r.platforms.map(p => p.name).join(', ')}">
          <g class="nft-links">${spots.map(s => `<path d="${curve(s)}"/>`).join('')}</g>
          ${spots.map((s, i) => `<circle class="nft-pulse" r="3"><animateMotion dur="3.6s" begin="-${(i * 0.9).toFixed(1)}s" repeatCount="indefinite" path="${curve(s)}" keyPoints="1;0" keyTimes="0;1" calcMode="linear"/></circle>`).join('')}
          <circle class="nft-artist-ring" cx="240" cy="210" r="58"/>
          <image href="${(window.BEVO_ROOT || '')}images/bevo-coin.png" x="186" y="156" width="108" height="108"/>
          ${r.platforms.map((p, i) => {
            const [x, y] = spots[i];
            const tile = `
              <rect class="reach-tile" x="${x - 52}" y="${y - 52}" width="104" height="104"/>
              <svg x="${x - 20}" y="${y - 32}" width="40" height="40" viewBox="0 0 24 24"><path class="reach-logo" d="${(B.icons || {})[p.icon] || p.path || ''}"/></svg>
              <text class="reach-name" x="${x}" y="${y + 30}" text-anchor="middle">${p.name}</text>`;
            return p.url ? `<a href="${p.url}" target="_blank" rel="noopener" aria-label="BEVO on ${p.name}" class="reach-link">${tile}</a>` : `<g>${tile}</g>`;
          }).join('')}
        </svg>
        <p class="reach-cap">${r.label}</p>`;
    }

    const n = B.openStage.nft;
    if ($('stage-nft') && n) {
      $('stage-nft').innerHTML = `
        <div class="nft-copy">
          <p class="section-label">${n.label}</p>
          <h2 class="section-title">${n.title}</h2>
          <div class="section-rule"></div>
          <p class="nft-intro">${n.intro}</p>
        </div>
        <div class="nft-diagram" aria-hidden="true">
          <svg viewBox="0 0 520 240" role="presentation">
            <g class="nft-links">
              <path d="M150 120 C 250 120, 270 50, 370 50"/>
              <path d="M150 120 L 370 120"/>
              <path d="M150 120 C 250 120, 270 190, 370 190"/>
            </g>
            <circle class="nft-pulse" r="3"><animateMotion dur="3.2s" repeatCount="indefinite" path="M150 120 C 250 120, 270 50, 370 50"/></circle>
            <circle class="nft-pulse" r="3"><animateMotion dur="3.2s" begin="-2.1s" repeatCount="indefinite" path="M150 120 L 370 120"/></circle>
            <circle class="nft-pulse" r="3"><animateMotion dur="3.2s" begin="-1.05s" repeatCount="indefinite" path="M150 120 C 250 120, 270 190, 370 190"/></circle>
            <circle class="nft-artist-ring" cx="95" cy="120" r="56"/>
            <image href="${(window.BEVO_ROOT || '')}images/bevo-coin.png" x="45" y="70" width="100" height="100"/>
            <text class="nft-cap" x="95" y="205" text-anchor="middle">ARTIST NFT</text>
            ${[['Music',50],['Visual',120],['Writing',190]].map(([t,y]) => `
              <rect class="nft-work" x="370" y="${y-24}" width="120" height="48"/>
              <text class="nft-work-t" x="430" y="${y+5}" text-anchor="middle">${t}</text>`).join('')}
            <text class="nft-cap" x="430" y="236" text-anchor="middle">WORK NFTS</text>
          </svg>
        </div>
        <div class="nft-cards">
          ${n.cards.map(c => `
            <article class="nft-card">
              <p class="nft-tag">${c.tag}</p>
              <h3>${c.title}</h3>
              <p>${c.text}</p>
            </article>`).join('')}
        </div>
        <p class="nft-note">${n.note}</p>`;
    }
  }

  // ── A message from Bevo ───────────────────────────────────────────────
  if ($('message-body') && B.message) {
    const m = B.message;
    $('message-body').innerHTML = `
      <p class="section-label">A message from Bevo</p>
      <blockquote class="message-quote">“${m.quote}”</blockquote>
      ${m.paragraphs.map(p => `<p class="message-para">${p}</p>`).join('')}
      <p class="message-signoff">${m.signoff}</p>
      <p class="message-close">What is your art?<br><span>This is your art. BEVO.</span></p>`;
  }

  // ── Footer ────────────────────────────────────────────────────────────
  if ($('footer-links')) {
    const s = B.social || {};
    const I = B.icons || {};
    const icon = k => I[k] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>` : '';
    // Official channels as icons; X first
    const channels = [
      ['X',           'x',        s.x],
      ['TikTok',      'tiktok',   s.tiktok],
      ['YouTube',     'youtube',  s.youtube],
      ['Discord',     'discord',  s.discord],
      ['Telegram',    'telegram', s.telegram],
      ['Spotify',     'spotify',  s.spotify],
      ['Apple Music', 'apple',    s.apple],
    ].filter(([, , url]) => url);
    const wp = B.site && B.site.whitepaper && (window.BEVO_ROOT || '') + B.site.whitepaper;
    $('footer-links').innerHTML = `
      <div class="footer-icons">
        ${channels.map(([label, k, url]) => `<a href="${url}" class="footer-icon" target="_blank" rel="noopener" aria-label="BEVO on ${label}" title="${label}">${icon(k)}</a>`).join('')}
      </div>
      ${s.email ? `<a href="mailto:${s.email}" class="footer-link footer-email" aria-label="Email BEVO at ${s.email}">${icon('email')}<span>${s.email}</span></a>` : ''}
      ${wp ? `<a href="${wp}" class="footer-link" target="_blank" rel="noopener">Whitepaper</a>` : ''}`;
  }

  if ($('footer-year')) $('footer-year').textContent = `© ${new Date().getFullYear()} bevo.art`;
  if ($('footer-legal') && B.token) $('footer-legal').textContent = B.token.disclaimer;
})();
