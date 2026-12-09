export const contact = {
  email: "info@coltonfouch.com",
  linkedin: "https://linkedin.com/in/coltonfouch",
  location: "Ventura, CA",
} as const;

export const profile = {
  title: "Colton Fouch — Senior Platform Manager",
  description:
    "Senior Platform Manager at Patagonia in Ventura, CA, moving into security engineering. Least privilege, patching, and secure-by-default Macs across 500+ devices.",
  headline: ["Hi, I'm Colton Fouch.", "I support the people working to save our home planet."],
  contactNote:
    "If you're hiring for security engineering, or working on identity, endpoint security, or device management, email me.",
} as const;

export const nav = [
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;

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
    dates: "",
    desc: "IT lead on staff. Moved the network from Cisco Meraki, which cost more than the church needed, to Ubiquiti UniFi, and moved all security cameras to UniFi Protect. Enforced MFA on staff accounts and deployed Bitwarden to replace sticky-note passwords. Help run the auditorium: 3 LED screens, a conference monitor, ProPresenter, a Blackmagic DeckLink Duo, and a 4 M/E video switcher.",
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

export type CaseGroup = "security" | "other";

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  group: CaseGroup;
  metric: string;
  metricLabel: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "platform-sso",
    title: "Platform SSO & Identity",
    summary: "Touch ID sign-in backed by the Secure Enclave, and admin rights only when someone needs them.",
    description: "I moved 500+ Macs from passwords to Touch ID sign-in with Platform SSO, with the key held in the Secure Enclave.",
    tags: ["Jamf Connect", "Platform SSO", "Entra ID", "Secure Enclave", "macOS", "Touch ID"],
    group: "security",
    metric: "Passwordless",
    metricLabel: "Authentication",
  },
  {
    slug: "zero-touch",
    title: "Secure-by-Default Provisioning",
    summary: "Every Mac enrolls on first boot with FileVault on and security baselines applied. No more imaging.",
    description: "I replaced imaging with single-touch enrollment. Every Mac enrolls on first boot with FileVault on and security baselines applied, and setup went from 2–4 hours of IT time to under 20 minutes.",
    tags: ["Jamf Pro", "Apple Business Manager", "macOS", "Entra ID", "Bash", "Setup Manager"],
    group: "security",
    metric: "hours → 20min",
    metricLabel: "Provisioning time",
  },
  {
    slug: "patch-automation",
    title: "Patch Compliance",
    summary: "Jamf App Catalog for third-party apps, and deadlines for macOS updates.",
    description: "Third-party app patching through Jamf App Catalog, and the first year every Mac at Patagonia ran the same version of macOS.",
    tags: ["Jamf Pro", "Jamf App Catalog", "macOS", "Patch management"],
    group: "security",
    metric: "Same macOS",
    metricLabel: "Across every Mac",
  },
  {
    slug: "content-caching",
    title: "Content Caching",
    summary: "A local cache at headquarters so a macOS update downloads once, not once per Mac.",
    description: "Apple Content Caching at headquarters, so a macOS update downloads once instead of once per Mac.",
    tags: ["Content Caching", "DNS/DHCP", "Apple", "Networking", "macOS Server"],
    group: "other",
    metric: "Local",
    metricLabel: "macOS updates at HQ",
  },
  {
    slug: "live-streaming",
    title: "Live Streaming Infrastructure",
    summary: "A multi-camera town hall stream built on OBS, ProPresenter, and Microsoft Teams.",
    description: "A multi-camera town hall stream built on OBS, ProPresenter, and Microsoft Teams, for hybrid town halls.",
    tags: ["OBS Studio", "ProPresenter", "Microsoft Teams", "NDI", "A/V Hardware"],
    group: "other",
    metric: "Hybrid",
    metricLabel: "Town halls",
  },
];

export function caseStudy(slug: string): CaseStudy {
  const found = caseStudies.find((study) => study.slug === slug);
  if (!found) throw new Error(`Unknown case study: ${slug}`);
  return found;
}

export const securityStudies = caseStudies.filter((study) => study.group === "security");
export const otherStudies = caseStudies.filter((study) => study.group === "other");
