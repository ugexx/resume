/* The Spotify side of /api. Runs on Cloudflare, never in the browser. */
const TWO_HOURS = 2 * 60 * 60 * 1000;

export const configured = (env) => Boolean(env.SPOTIFY_CLIENT_ID && env.SPOTIFY_CLIENT_SECRET && env.SONGS);

/** Trade a sign-in code or the saved refresh token for an access token. */
export async function token(env, body) {
  const r = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Basic " + btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`),
    },
    body: new URLSearchParams(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || `token ${r.status}`);
  return data;
}

export async function api(path, accessToken) {
  const r = await fetch("https://api.spotify.com/v1" + path, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!r.ok) throw new Error(`spotify ${r.status}`);
  return r.json();
}

/** The last four different songs, newest first, with only what the page shows. */
export function lastFour(recent) {
  const songs = new Map();
  for (const { track } of recent.items ?? []) {
    const url = track?.external_urls?.spotify, images = track?.album?.images ?? [];
    const cover = (images.filter((i) => i.width >= 300).at(-1) ?? images[0])?.url;
    if (!track?.id || track.is_local || songs.has(track.id)) continue;
    if (!url?.startsWith("https://open.spotify.com/") || !cover?.startsWith("https://i.scdn.co/")) continue;
    songs.set(track.id, { title: track.name, artist: track.artists.map((a) => a.name).join(", "), album: track.album.name, ms: track.duration_ms, url, cover });
    if (songs.size === 4) break;
  }
  return [...songs.values()];
}

export const recentSongs = async (accessToken) => lastFour(await api("/me/player/recently-played?limit=50", accessToken));

/** The saved songs, asking Spotify again only when the last ask was over two hours ago. */
export async function getSongs(env, now = Date.now()) {
  const saved = (await env.SONGS.get("songs", "json")) ?? { songs: [], checked: 0 };
  if (now - saved.checked < TWO_HOURS) return saved.songs;
  const refresh = await env.SONGS.get("refresh");
  if (!refresh) return saved.songs;
  let songs = saved.songs;
  try {
    const t = await token(env, { grant_type: "refresh_token", refresh_token: refresh });
    // Spotify sometimes hands back a new refresh token, and then the old one stops working
    if (t.refresh_token && t.refresh_token !== refresh) await env.SONGS.put("refresh", t.refresh_token);
    const recent = await recentSongs(t.access_token);
    if (recent.length) songs = recent;
  } catch (error) {
    console.error("Spotify:", error.message);
    // The sign-in ran out (about every six months) or was withdrawn: keep the songs, wait for /api/spotify/connect
    if (error.message === "invalid_grant") await env.SONGS.delete("refresh");
  }
  await env.SONGS.put("songs", JSON.stringify({ songs, checked: now }));
  return songs;
}

export const page = (message, status = 200, headers = {}) =>
  new Response(message + "\n", { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff", ...headers } });
