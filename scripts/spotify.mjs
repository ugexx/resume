/* What songs.mjs and spotify-login.mjs share. */

/** Trade a sign-in code or the refresh token for an access token. */
export async function token(id, secret, body) {
  const r = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64") },
    body: new URLSearchParams(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || `token ${r.status}`);
  return data;
}

/** The last four different songs, newest first, with only what the page shows. */
export async function lastFour(accessToken) {
  const r = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=50", { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!r.ok) throw new Error(`recently played ${r.status}`);
  const songs = new Map();
  for (const { track } of (await r.json()).items ?? []) {
    const url = track?.external_urls?.spotify, images = track?.album?.images ?? [];
    const cover = (images.filter((i) => i.width >= 300).at(-1) ?? images[0])?.url;
    if (!track?.id || track.is_local || songs.has(track.id)) continue;
    if (!url?.startsWith("https://open.spotify.com/") || !cover?.startsWith("https://i.scdn.co/")) continue;
    songs.set(track.id, { title: track.name, artist: track.artists.map((a) => a.name).join(", "), album: track.album.name, ms: track.duration_ms, url, cover });
    if (songs.size === 4) break;
  }
  return [...songs.values()];
}
