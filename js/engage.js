/* ─── Likes and views (talks to netlify/functions/engage.mjs) ─────────────
   Remembers which items this browser has liked, and counts a view once per
   item per visit. If the counts can't be reached (for example when the site
   is opened straight from your computer), the numbers stay hidden and the
   rest of the gallery works as normal.
──────────────────────────────────────────────────────────────────────── */

(function () {
  const API = '/api/engage';
  const LIKED_KEY = 'bevo-liked';

  const safe = (fn, fallback) => { try { return fn(); } catch { return fallback; } };
  const liked = new Set(safe(() => JSON.parse(localStorage.getItem(LIKED_KEY) || '[]'), []));
  const saveLiked = () => safe(() => localStorage.setItem(LIKED_KEY, JSON.stringify([...liked])));

  const counts = {};
  let online = false;
  const listeners = new Set();
  const emit = id => listeners.forEach(fn => fn(id));

  async function load(ids) {
    if (!ids.length) return;
    try {
      const res = await fetch(`${API}?ids=${encodeURIComponent(ids.join(','))}`, { headers: { accept: 'application/json' } });
      if (!res.ok || !(res.headers.get('content-type') || '').includes('json')) throw new Error(res.status);
      Object.assign(counts, await res.json());
      online = true;
    } catch {
      online = false;
    }
    ids.forEach(emit);
  }

  async function send(id, action) {
    if (!online) return;
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id, action }),
      });
      if (res.ok) { counts[id] = await res.json(); emit(id); }
    } catch { /* keep the optimistic count */ }
  }

  function toggleLike(id) {
    const c = counts[id] || (counts[id] = { likes: 0, views: 0 });
    if (liked.has(id)) { liked.delete(id); c.likes = Math.max(0, c.likes - 1); send(id, 'unlike'); }
    else               { liked.add(id);    c.likes += 1;                       send(id, 'like'); }
    saveLiked();
    emit(id);
  }

  function view(id) {
    const key = `bevo-viewed-${id}`;
    if (safe(() => sessionStorage.getItem(key), null)) return;
    safe(() => sessionStorage.setItem(key, '1'));
    const c = counts[id] || (counts[id] = { likes: 0, views: 0 });
    c.views += 1;
    emit(id);
    send(id, 'view');
  }

  window.BEVO_ENGAGE = {
    load,
    toggleLike,
    view,
    isLiked: id => liked.has(id),
    get: id => counts[id] || { likes: 0, views: 0 },
    get online() { return online; },
    onChange: fn => listeners.add(fn),
  };
})();
