export const contact = {
  email: "info@coltonfouch.com",
  linkedin: "https://linkedin.com/in/coltonfouch",
} as const;

/** The first one leads the list. */
export const life = [
  { name: "Dad", text: "Everything else gets scheduled around this." },
  { name: "Mornings", text: "15 to 30 quiet minutes in the Bible before the house is up." },
  { name: "Running", text: "New at it, and sticking with it." },
  { name: "3D printing", text: "Organizers, ornaments and the odd repair." },
  { name: "Home lab", text: "AI helpers I built and host myself." },
] as const;

export const work = {
  summary: "I moved 500+ Macs to Touch ID sign-in, and cut new Mac setup from hours to under 20 minutes.",
  roles: [
    { role: "Senior Platform Manager", company: "Patagonia", years: "2026 to now" },
    { role: "Platform Manager", company: "Patagonia", years: "2023 to 2026" },
    { role: "IT System Administrator II", company: "Patagonia", years: "2022 to 2023" },
    { role: "IT Systems Analyst", company: "Patagonia", years: "2018 to 2022" },
    { role: "IT Helpdesk Technician", company: "Guitar Center", years: "2016 to 2018" },
  ],
} as const;

/**
 * Shown until /api/songs answers with the last four songs played, and whenever it can't.
 * Copied from Spotify by hand on December 23, 2026. Every song must link back to Spotify.
 */
export const songs = [
  { title: "Are you holding on?", artist: "Memphis LK", album: "Are you holding on?", ms: 199390, url: "https://open.spotify.com/track/7tGD9cSJDw687rsBENBYdx", cover: "https://i.scdn.co/image/ab67616d00001e025ef1988a8571485679e77389" },
  { title: "In My Room", artist: "Julia Wolf", album: "PRESSURE", ms: 163874, url: "https://open.spotify.com/track/2Ui2JtVjnbHZuExldryCOA", cover: "https://i.scdn.co/image/ab67616d00001e02a89fdceada45b52f0de8601c" },
  { title: "Oxygen", artist: "Kings Kaleidoscope", album: "Zeal", ms: 265625, url: "https://open.spotify.com/track/5GkXehgbVpoEPCnVf840be", cover: "https://i.scdn.co/image/ab67616d00001e02d1bef8f3c4606f191b9aa080" },
  { title: "!BAD SENSORY!", artist: "Primrose", album: "!BAD SENSORY!", ms: 240239, url: "https://open.spotify.com/track/7i4exCE8i1zonnFIEJwcQd", cover: "https://i.scdn.co/image/ab67616d00001e02fdd84cf3c3cc7821d06fdb58" },
];
