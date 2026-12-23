export const contact = {
  email: "info@coltonfouch.com",
  linkedin: "https://linkedin.com/in/coltonfouch",
  location: "Ventura, CA",
} as const;

export const profile = {
  title: "Colton Fouch — Senior Platform Manager",
  description:
    "Senior Platform Manager at Patagonia in Ventura, CA. Least privilege, patching, and secure-by-default Macs across 500+ devices.",
} as const;

export const facts = [
  { key: "Identity", value: "Platform SSO on 500+ Macs. Touch ID, key held in the Secure Enclave." },
  { key: "Least privilege", value: "Just-in-time admin rights through Jamf Connect." },
  { key: "Hardening", value: "FileVault and security baselines applied at enrollment." },
  { key: "Patching", value: "Jamf App Catalog for every supported third-party Mac app." },
  { key: "MDM", value: "Jamf Pro + Intune" },
  { key: "Certified", value: "CompTIA Network+, Jamf Certified Admin, Jamf Certified Tech" },
] as const;

export interface Role {
  company: string;
  role: string;
  dates: string;
  desc: string;
  tags: string[];
}

export const roles: Role[] = [
  {
    company: "Patagonia · Ventura, CA",
    role: "Senior Platform Manager",
    dates: "Jul 2026 – Present",
    desc: "Own macOS endpoint strategy for a global, hybrid workforce. Help run Jamf Pro for 500+ macOS and iOS devices. Moved 500+ Macs to Platform SSO, so people sign in with Touch ID and the key stays in the Secure Enclave. Set up just-in-time admin rights through Jamf Connect privilege elevation.",
    tags: ["Jamf Pro", "Jamf Connect", "Platform SSO", "Entra ID"],
  },
  {
    company: "Patagonia · Ventura, CA",
    role: "Platform Manager",
    dates: "Oct 2023 – Jul 2026",
    desc: "Deployed Jamf App Catalog to patch every third-party macOS app Patagonia supports, and got every Mac onto the same macOS version for the first time. Replaced imaging with single-touch enrollment that cut setup from 2–4 hours to under 20 minutes. Reviewed Palo Alto Networks firewall logs to narrow down network issues before escalating. Set up Content Caching at headquarters and built the town hall live stream.",
    tags: ["Jamf Pro", "Apple Business Manager", "Jamf App Catalog", "PAN firewall logs"],
  },
  {
    company: "Patagonia · Ventura, CA",
    role: "IT System Administrator II",
    dates: "Oct 2022 – Oct 2023",
    desc: "Managed 2,000+ Windows and macOS endpoints with Jamf Pro, SCCM, and Intune. Wrote PowerShell and Bash deployment scripts, configuration profiles, and patch workflows. Took the lead on Jamf Pro platform ownership and its future in our environment.",
    tags: ["Jamf Pro", "SCCM", "Intune", "PowerShell", "Bash"],
  },
  {
    company: "Patagonia · Ventura, CA",
    role: "IT Systems Analyst",
    dates: "Sep 2018 – Oct 2022",
    desc: "Supported headquarters and remote employees across North America, including the fast move to hybrid work in 2020.",
    tags: ["Zendesk", "Jamf Pro", "SCCM"],
  },
  {
    company: "Guitar Center · Westlake Village, CA",
    role: "IT Helpdesk Technician",
    dates: "Oct 2016 – Sep 2018",
    desc: "Supported corporate headquarters and 280+ stores. Managed the Mac fleet in Jamf Pro, Active Directory accounts, and hardware repair.",
    tags: ["Active Directory", "Jamf Pro", "Hardware"],
  },
  {
    company: "Church",
    role: "IT & Production",
    dates: "Dec 2024 – Dec 2026",
    desc: "IT lead on staff. Moved the network from Cisco Meraki, which cost more than the church needed, to Ubiquiti UniFi, and moved all security cameras to UniFi Protect. Enforced MFA on staff accounts and deployed Bitwarden to replace sticky-note passwords. Helped run the auditorium: 3 LED screens, a conference monitor, ProPresenter, a Blackmagic DeckLink Duo, and a 4 M/E video switcher.",
    tags: ["Ubiquiti UniFi", "UniFi Protect", "MFA", "Bitwarden", "ProPresenter"],
  },
];

export interface Skill {
  cat: string;
  items: string[];
}

export const skills: Skill[] = [
  { cat: "Identity & access", items: ["Entra ID", "Conditional Access", "MFA", "Platform SSO", "Jamf Connect", "Active Directory", "Secure Enclave", "Bitwarden"] },
  { cat: "Endpoint security", items: ["Jamf Pro", "Intune", "SCCM", "FileVault", "Compliance baselines", "Patch management", "Apple Business Manager", "macOS", "iOS", "Windows"] },
  { cat: "Network & security ops", items: ["Palo Alto Networks firewall log review", "SSL inspection", "Ubiquiti UniFi", "Cisco Meraki", "DNS/DHCP", "VPN", "Certificates"] },
  { cat: "Scripting & AI", items: ["PowerShell", "Bash", "GitHub Copilot", "Claude", "Grok", "Grok Bot", "OpenCode", "Ollama"] },
  { cat: "Certifications", items: ["CompTIA Network+", "Jamf Certified Admin", "Jamf Certified Tech"] },
];

export interface Song {
  title: string;
  artist: string;
  url: string;
}

/** Recent plays, copied from Spotify by hand. Spotify asks that every song link back to it. */
export const songs: Song[] = [
  { title: "Are you holding on?", artist: "Memphis LK", url: "https://open.spotify.com/track/7tGD9cSJDw687rsBENBYdx" },
  { title: "In My Room", artist: "Julia Wolf", url: "https://open.spotify.com/track/2Ui2JtVjnbHZuExldryCOA" },
  { title: "Oxygen", artist: "Kings Kaleidoscope", url: "https://open.spotify.com/track/5GkXehgbVpoEPCnVf840be" },
  { title: "!BAD SENSORY!", artist: "Primrose", url: "https://open.spotify.com/track/7i4exCE8i1zonnFIEJwcQd" },
];
export const songsAsOf = "December 23, 2026";
