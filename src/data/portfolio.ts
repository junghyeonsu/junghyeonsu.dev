// Both languages use the same timeline, project dates and link targets.
const roles = [
  {
    id: "intern",
    team: "Frontend Core",
    role: "Intern",
    startYear: 2022,
    startMonth: 6,
    endYear: 2022,
    endMonth: 10,
    color: "#5A9CB5",
  },
  {
    id: "ds",
    team: "Design System",
    role: "Frontend Engineer → Design Engineer",
    startYear: 2022,
    startMonth: 10,
    color: "#FA8112",
  },
  {
    id: "growthx",
    team: "Growth X TF",
    role: "Frontend Engineer",
    startYear: 2025,
    startMonth: 6,
    endYear: 2026,
    endMonth: 1,
    color: "#FACE68",
  },
  {
    id: "design-platform",
    team: "Design Platform",
    role: "Design Engineer",
    startYear: 2026,
    startMonth: 7,
    color: "#8B5CF6",
  },
];

export const experience = (lang: "ko" | "en") =>
  roles.map((role) => ({
    ...role,
    company: lang === "en" ? "Karrot" : "Daangn",
    companyLogo: "/portfolio/daangn-logo.webp",
  }));

export const work = {
  follow: { cover: "branches", period: "2026" },
  kapture: { cover: "compare", period: "2026" },
  assets: { cover: "assets", period: "2023 – Present" },
  surveys: { cover: "form", period: "2024 – Present" },
  "form-admin": { cover: "flow", period: "2026" },
  screens: { cover: "screens", period: "2026" },
  "icon-workbench": { cover: "pen", period: "2026" },

  "seed-site": { cover: "keyboard", period: "2026" },
  "seed-lynx": { cover: "switch", period: "2026 – Present" },
  "seed-doctor": { cover: "seed", period: "2026 – Present" },
  "seed-react": { cover: "site", period: "2024 – Present" },
  migration: { cover: "transfer", period: "2024 – 2025" },
  icons: { cover: "icons", period: "2023 – Present" },
  charts: { cover: "chart", period: "2026" },

  answers: { cover: "bubble", period: "2026" },
  campaigns: { cover: "game", period: "2025.06 – 2026.01" },
  rebrand: { cover: "brand", period: "2023.08 – 2023.09" },
  hiring: { cover: "paper", period: "2026" },
} as const;
