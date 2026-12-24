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
