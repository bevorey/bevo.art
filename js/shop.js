/* ─── Shop: BEVO Essentials ───────────────────────────────────────────────
   Renders BEVO.shop.products from content.js.
   <div id="shop-grid">                    every product (Shop page)
   <div id="shop-grid" data-picks="home">  only shop.homePicks (home page)

   Buying, in order of what's filled in for a product:
     storeDomain + storefrontToken + shopifyId → Shopify's own Add to cart
                                                 button and cart drawer
     storeUrl + handle                         → "View in store" link
     nothing yet                               → waitlist
──────────────────────────────────────────────────────────────────────── */

(function () {
  const grid = document.getElementById('shop-grid');
  if (!grid || !window.BEVO || !BEVO.shop) return;

  const S = BEVO.shop;
  const ROOT = window.BEVO_ROOT || '';
  const local = p => (!p || /^(https?:)?\/\//.test(p) || p.startsWith('/') ? p : ROOT + p);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: S.currency || 'USD', maximumFractionDigits: 0 }).format(n);

  const home = grid.dataset.picks === 'home';
  const products = home
    ? (S.homePicks || []).map(id => S.products.find(p => p.id === id)).filter(Boolean)
    : S.products;

  const shopifyReady = !!(S.storeDomain && S.storefrontToken);
  const shopPage = local(BEVO.site && BEVO.site.shopPage);
  const waitlistHref = home ? `${shopPage}#shop-waitlist` : '#shop-waitlist';

  function action(p) {
    if (shopifyReady && p.shopifyId) return `<div class="sp-buy" data-shopify="${esc(p.shopifyId)}"></div>`;
    if (S.storeUrl && p.handle) {
      return `<a class="btn btn-gold sp-cta" href="${esc(S.storeUrl.replace(/\/$/, ''))}/products/${encodeURIComponent(p.handle)}" target="_blank" rel="noopener">View in store</a>`;
    }
    return `<a class="sp-soon" href="${waitlistHref}">Coming soon. Join the waitlist</a>`;
  }

  grid.innerHTML = products.map(p => {
    const c0 = p.colours[0];
    return `
    <article class="sp" data-id="${esc(p.id)}">
      <div class="sp-media">
        <img class="sp-img" src="${esc(local(c0.images[0]))}" alt="${esc(p.name)} in ${esc(c0.name.toLowerCase())}" loading="lazy" width="800" height="1000">
        ${c0.images[1] ? `<img class="sp-img sp-img-alt" src="${esc(local(c0.images[1]))}" alt="" loading="lazy" width="800" height="1000">` : ''}
      </div>
      <div class="sp-info">
        <div class="sp-row">
          <h3 class="sp-name">${esc(p.name)}</h3>
          <p class="sp-price">${money(p.price)}</p>
        </div>
        <div class="sp-row">
          <div class="sp-colours" role="group" aria-label="Colour">
            ${p.colours.map((c, i) => `
              <button type="button" class="sp-swatch" data-c="${i}" aria-pressed="${i === 0}" aria-label="${esc(c.name)}" title="${esc(c.name)}" style="--sw:${esc(c.swatch)}"></button>`).join('')}
            <span class="sp-colour-name">${esc(c0.name)}</span>
          </div>
        </div>
        ${action(p)}
      </div>
    </article>`;
  }).join('') + (!home && S.collection ? `
    <figure class="sp-feature">
      <div class="sp-feature-media"><img src="${esc(local(S.collection.src))}" alt="${esc(S.collection.caption)}" loading="lazy"></div>
      <figcaption>${esc(S.collection.caption)}</figcaption>
    </figure>` : '');

  // ── Colourways ────────────────────────────────────────────────────────
  grid.addEventListener('click', e => {
    const b = e.target.closest('.sp-swatch');
    if (!b) return;
    const card = b.closest('.sp');
    const p = S.products.find(x => x.id === card.dataset.id);
    const c = p.colours[+b.dataset.c];
    const imgs = card.querySelectorAll('.sp-img');
    imgs[0].src = local(c.images[0]);
    imgs[0].alt = `${p.name} in ${c.name.toLowerCase()}`;
    if (imgs[1]) imgs[1].src = local(c.images[1] || c.images[0]);
    card.querySelector('.sp-colour-name').textContent = c.name;
    card.querySelectorAll('.sp-swatch').forEach(s => s.setAttribute('aria-pressed', String(s === b)));
  });

  // ── Details strip (Shop page) ─────────────────────────────────────────
  const det = document.getElementById('shop-details');
  if (det && S.details) {
    det.innerHTML = S.details.map(d => `
      <figure class="sp-detail">
        <img src="${esc(local(d.src))}" alt="${esc(d.caption)}" loading="lazy">
        <figcaption>${esc(d.caption)}</figcaption>
      </figure>`).join('');
  }

  // ── Waitlist form (Netlify Forms: Forms > shop-waitlist) ──────────────
  const form = document.getElementById('shop-waitlist-form');
  if (form) {
    const sel = form.querySelector('select[name="interest"]');
    if (sel) sel.insertAdjacentHTML('beforeend', S.products.map(p => `<option>${esc(p.name)}</option>`).join(''));
    const msg = form.querySelector('.form-message');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending';
      msg.className = 'form-message';
      msg.textContent = '';
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString(),
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        msg.classList.add('is-success');
        msg.textContent = 'You\u2019re on the list. We\u2019ll tell you the moment the shop opens.';
        btn.textContent = 'Joined';
      } catch {
        msg.textContent = 'That didn\u2019t send. Check your connection and try again.';
        btn.disabled = false;
        btn.textContent = 'Join the waitlist';
      }
    });
  }

  // ── Shopify Buy Button (only once the store details are filled in) ────
  const mounts = grid.querySelectorAll('[data-shopify]');
  if (!shopifyReady || !mounts.length) return;

  const SDK = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
  const s = document.createElement('script');
  s.src = SDK;
  s.async = true;
  s.onload = () => {
    const client = ShopifyBuy.buildClient({ domain: S.storeDomain, storefrontAccessToken: S.storefrontToken });
    ShopifyBuy.UI.onReady(client).then(ui => {
      const font = { 'font-family': 'Space Mono, monospace', 'font-size': '12px', 'letter-spacing': '0.1em' };
      mounts.forEach(node => ui.createComponent('product', {
        id: node.dataset.shopify,
        node,
        moneyFormat: '%24%7B%7Bamount_no_decimals%7D%7D',
        options: {
          product: {
            // Name, price and photo already show on the card; Shopify adds
            // size/colour choices and the Add to cart button.
            contents: { img: false, title: false, price: false, options: true, quantity: false, button: true },
            text: { button: 'Add to cart' },
            styles: {
              product: { 'text-align': 'left', 'max-width': '100%' },
              button: Object.assign({ 'background-color': '#c8b48c', color: '#0a0806', 'border-radius': '0', ':hover': { 'background-color': '#e0cda8' } }, font),
            },
          },
          cart: {
            text: { title: 'Your bag', button: 'Checkout' },
            styles: { button: Object.assign({ 'background-color': '#c8b48c', color: '#0a0806', 'border-radius': '0' }, font) },
          },
          toggle: { styles: { toggle: { 'background-color': '#c8b48c', color: '#0a0806' } } },
        },
      }));
    });
  };
  document.head.appendChild(s);
})();