import { configured, getSongs } from "../../src/lib/spotify.js";

/** The last four songs played, or an empty list until Spotify is connected. */
export async function onRequestGet({ env }) {
  let songs = [];
  try {
    if (configured(env)) songs = await getSongs(env);
  } catch (error) {
    console.error("songs:", error.message);
  }
  return Response.json({ songs }, { headers: { "Cache-Control": "public, max-age=300", "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff" } });
}
