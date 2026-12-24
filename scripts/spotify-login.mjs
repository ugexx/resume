/* Connects Spotify: `npm run spotify`. Signs in through the browser and saves the keys as GitHub secrets.
   Nothing is written to disk or printed. Needs the GitHub CLI, signed in. */
import { execFileSync, spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { lastFour, token } from "./spotify.mjs";

const REPO = "ugexx/resume", REDIRECT = "http://127.0.0.1:8888/callback";
const stop = (message) => { console.error("\n" + message); process.exit(1); };

if (spawnSync("gh", ["auth", "status"]).status !== 0) stop("Sign in to the GitHub CLI first: brew install gh && gh auth login");

let quiet = false;
const out = new Writable({ write(chunk, _, done) { if (!quiet) process.stdout.write(chunk); done(); } });
const ask = createInterface({ input: process.stdin, output: out, terminal: true });
const id = (await ask.question("Spotify Client ID: ")).trim();
process.stdout.write("Spotify Client secret (hidden): ");
quiet = true;
const secret = (await ask.question("")).trim();
quiet = false;
ask.close();
if (!id || !secret) stop("Both are needed. They're in your app's settings at https://developer.spotify.com/dashboard");

const state = randomUUID(), to = new URL("https://accounts.spotify.com/authorize");
to.search = new URLSearchParams({ client_id: id, response_type: "code", redirect_uri: REDIRECT, scope: "user-read-recently-played", state });

const code = await new Promise((resolve) => {
  const server = createServer((req, res) => {
    const url = new URL(req.url, REDIRECT);
    if (url.pathname !== "/callback") return res.writeHead(404).end();
    const good = url.searchParams.get("state") === state && url.searchParams.get("code");
    res.writeHead(good ? 200 : 400, { "Content-Type": "text/plain; charset=utf-8", Connection: "close" });
    res.end(good ? "Signed in. You can close this tab and go back to the terminal." : "That sign-in didn't finish. Try again from the terminal.");
    server.close();
    good ? resolve(good) : stop("That sign-in didn't finish. Run npm run spotify to try again.");
  });
  server.on("error", () => stop("Port 8888 is busy. Close whatever is using it and try again."));
  server.listen(8888, "127.0.0.1", () => {
    console.log("\n\nSign in to Spotify in your browser. If it doesn't open, go to:\n" + to.href);
    if (process.platform === "darwin") spawnSync("open", [to.href]);
  });
});

try {
  const t = await token(id, secret, { grant_type: "authorization_code", code, redirect_uri: REDIRECT });
  const songs = await lastFour(t.access_token);
  for (const [name, value] of Object.entries({ SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: t.refresh_token }))
    execFileSync("gh", ["secret", "set", name, "--repo", REPO], { input: value, stdio: ["pipe", "ignore", "inherit"] });
  execFileSync("gh", ["workflow", "run", "songs.yml", "--repo", REPO, "--ref", "main"], { stdio: "ignore" });
  console.log("\nConnected. These will be on the site in a few minutes:\n" + songs.map((s) => `  ${s.title}, ${s.artist}`).join("\n"));
} catch (error) {
  stop(`That didn't work: ${error.message}`);
}
