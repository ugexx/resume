# Playing lately

Every three hours, `.github/workflows/songs.yml` asks Spotify for the last four different songs played. When they've changed, it saves them to `src/data/songs.json` and redeploys the site. If Spotify doesn't answer, the site keeps the songs it had.

The keys live only in this repo's GitHub secrets. Never commit them or paste them anywhere else.

## Set it up (once)

1. At https://developer.spotify.com/dashboard, create an app. Redirect URI, exactly: `http://127.0.0.1:8888/callback`. Pick Web API. Keep its settings open for the Client ID and Client secret.
2. On your Mac, with Node and the GitHub CLI (`brew install node gh`, then `gh auth login`):

   ```sh
   gh repo clone ugexx/resume
   cd resume
   npm run spotify
   ```

It asks for the two keys, opens Spotify to sign in, saves everything as GitHub secrets and starts the first update.

## About every six months

Spotify ends the sign-in after 180 days. The site keeps its songs, and an issue called "Sign in to Spotify again" opens here, which emails you. Run `npm run spotify` again, then close the issue. The same thing happens in the rare case that Spotify replaces the key early.

## Update right now

In GitHub: Actions, "Update songs", Run workflow.
