// ─── Gallery likes and views ────────────────────────────────────────────────
// A Netlify Function that stores a like count and a view count for each
// gallery item in Netlify Blobs (Netlify's built-in storage, no setup needed).
//
//   GET  /api/engage?ids=a,b,c       → { "a": { "likes": 3, "views": 41 }, ... }
//   POST /api/engage  { id, action } → the item's new counts
//        action: "like" | "unlike" | "view"
//
// Counts can be inflated by someone determined to script it; this is a
// popularity signal for the gallery, not a vote. Holder voting will need
// wallet sign-in.

import { getStore } from "@netlify/blobs";

const ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const ACTIONS = new Set(["like", "unlike", "view"]);
const EMPTY = { likes: 0, views: 0 };

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req) => {
  const store = getStore({ name: "gallery-engagement", consistency: "strong" });

  if (req.method === "GET") {
    const ids = (new URL(req.url).searchParams.get("ids") || "")
      .split(",")
      .filter((id) => ID.test(id))
      .slice(0, 100);
    const out = {};
    await Promise.all(
      ids.map(async (id) => {
        out[id] = (await store.get(id, { type: "json" })) || { ...EMPTY };
      })
    );
    return json(out);
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Send JSON with an id and an action." }, 400);
    }
    const { id, action } = body || {};
    if (!ID.test(id || "") || !ACTIONS.has(action)) {
      return json({ error: "Unknown id or action." }, 400);
    }
    const cur = { ...EMPTY, ...((await store.get(id, { type: "json" })) || {}) };
    if (action === "like") cur.likes += 1;
    if (action === "unlike") cur.likes = Math.max(0, cur.likes - 1);
    if (action === "view") cur.views += 1;
    await store.setJSON(id, cur);
    return json(cur);
  }

  return json({ error: "Use GET or POST." }, 405);
};

export const config = { path: "/api/engage" };
