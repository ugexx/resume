# Playing lately

The page asks `/api/songs` for the last four different songs played. That function asks Spotify at most once every two hours, saves the answer in Cloudflare KV, and keeps showing the last four it had if Spotify doesn't answer. Until Spotify is connected, the page shows the songs in `src/data/site.ts`.

Keys live only in Cloudflare. Never commit them or paste them anywhere else.

## Set it up (once, after this is live)

1. **Spotify.** At https://developer.spotify.com/dashboard, create an app. Redirect URI, exactly: `https://coltonfouch.com/api/spotify/callback`. Pick Web API. Open its settings for the Client ID and Client secret.
2. **Cloudflare storage.** Under Storage & databases, open Workers KV and create a namespace called `coltonfouch-songs`.
3. **Cloudflare project.** Under Workers & Pages, open `coltonfouch`, then Settings, with Production selected:
   - Bindings: add a KV namespace. Variable name `SONGS`, namespace `coltonfouch-songs`.
   - Variables and Secrets: add `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET`. Encrypt both.
4. **Redeploy**, so the site picks those up: in GitHub, Actions, "Deploy to Cloudflare Pages", Run workflow on `main`.
5. **Connect.** Open https://coltonfouch.com/api/spotify/connect right away and sign in. It answers with the songs that are now on the site. The first account to connect is the only one that can connect again.

## About every six months

Spotify ends the sign-in after 180 days. The site keeps showing the last four songs it had. Open https://coltonfouch.com/api/spotify/connect to sign in again.

## If something is off

- "Spotify isn't set up yet": a key or the `SONGS` binding is missing, or the site wasn't redeployed after adding them.
- "Connected to a different Spotify account": delete the `owner` key in the KV namespace, then connect again.
