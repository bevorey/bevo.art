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
      $('stage-steps').innerHTML = B.openStage.steps.map(s => `
        <li class="stage-step">
          <div>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </div>
        </li>`).join('');
    }
    if ($('stage-status')) $('stage-status').textContent = B.openStage.status;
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
    const links = [
      ['Spotify',     s.spotify],
      ['Apple Music', s.apple],
      ['Telegram',    s.telegram],
      ['Whitepaper',  B.site && B.site.whitepaper && (window.BEVO_ROOT || '') + B.site.whitepaper],
    ].filter(([, url]) => url);
    $('footer-links').innerHTML = links.map(([label, url]) =>
      `<a href="${url}" class="footer-link" target="_blank" rel="noopener">${label}</a>`).join('');
  }
  if ($('footer-year')) $('footer-year').textContent = `© ${new Date().getFullYear()} bevo.art`;
  if ($('footer-legal') && B.token) $('footer-legal').textContent = B.token.disclaimer;
})();
