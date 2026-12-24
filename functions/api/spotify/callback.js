import { api, configured, page, recentSongs, token } from "../../../src/lib/spotify.js";

/**
 * Spotify sends the browser back here after the sign-in. The first account to connect is remembered,
 * and only that account can connect again, so nobody else can put their songs on the site.
 */
export async function onRequestGet({ request, env }) {
  if (!configured(env)) return page("Spotify isn’t set up yet. See docs/spotify.md in the repo.", 503);
  const url = new URL(request.url), code = url.searchParams.get("code"), state = url.searchParams.get("state");
  const cookie = /(?:^|;\s*)__Host-spotify=([^;]+)/.exec(request.headers.get("Cookie") ?? "")?.[1];
  const done = { "Set-Cookie": "__Host-spotify=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" };
  if (!code || !state || state !== cookie) return page("That sign-in didn’t finish. Open /api/spotify/connect to try again.", 400, done);
  try {
    const t = await token(env, { grant_type: "authorization_code", code, redirect_uri: url.origin + url.pathname });
    const { id } = await api("/me", t.access_token), owner = await env.SONGS.get("owner");
    if (!id || (owner && owner !== id)) return page("This site is connected to a different Spotify account.", 403, done);
    const songs = await recentSongs(t.access_token);
    if (!owner) await env.SONGS.put("owner", id);
    await env.SONGS.put("refresh", t.refresh_token);
    await env.SONGS.put("songs", JSON.stringify({ songs, checked: Date.now() }));
    return page(`Connected. On the site now:\n\n${songs.map((s) => `${s.title}, ${s.artist}`).join("\n") || "No songs yet. Play something and check back in two hours."}`, 200, done);
  } catch (error) {
    console.error("connect:", error.message);
    return page("Spotify didn’t accept that sign-in. Open /api/spotify/connect to try again.", 502, done);
  }
}
