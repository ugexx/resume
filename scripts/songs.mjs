/* Writes the last four songs played to src/data/songs.json. Run by .github/workflows/songs.yml.
   When Spotify can't answer, the file stays as it is, so the site keeps the songs it had. */
import { appendFileSync, writeFileSync } from "node:fs";
import { lastFour, token } from "./spotify.mjs";

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh, GITHUB_OUTPUT: output } = process.env;

if (!id || !secret || !refresh) {
  console.log("::notice::Spotify isn't connected yet. See docs/spotify.md.");
} else {
  try {
    const t = await token(id, secret, { grant_type: "refresh_token", refresh_token: refresh });
    const songs = await lastFour(t.access_token);
    if (songs.length === 4) writeFileSync(new URL("../src/data/songs.json", import.meta.url), JSON.stringify({ live: true, songs }, null, 2) + "\n");
    console.log(songs.map((s) => `${s.title}, ${s.artist}`).join("\n"));
  } catch (error) {
    console.log(`::warning::Spotify: ${error.message}`);
    // The sign-in ended. The workflow opens an issue, which emails Colton once.
    if (error.message === "invalid_grant" && output) appendFileSync(output, "expired=true\n");
  }
}
