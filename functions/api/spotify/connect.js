import { configured, page } from "../../../src/lib/spotify.js";

/** Colton opens this once, and again about every six months, to sign in to Spotify. */
export function onRequestGet({ request, env }) {
  if (!configured(env)) return page("Spotify isn’t set up yet. See docs/spotify.md in the repo.", 503);
  const state = crypto.randomUUID();
  const to = new URL("https://accounts.spotify.com/authorize");
  to.search = new URLSearchParams({
    client_id: env.SPOTIFY_CLIENT_ID,
    response_type: "code",
    redirect_uri: new URL("/api/spotify/callback", request.url).href,
    scope: "user-read-recently-played",
    state,
  });
  return new Response(null, {
    status: 302,
    headers: { Location: to.href, "Cache-Control": "no-store", "Set-Cookie": `__Host-spotify=${state}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax` },
  });
}
