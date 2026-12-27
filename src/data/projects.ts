export type Tone =
  | "orange"
  | "green"
  | "graphite"
  | "blue"
  | "purple"
  | "butter"
  | "oxblood"
  | "pink";

// Only personal work appears on the home page, in Projects and in the next-project loop.
const projects = [
  {
    piece: "spark",
    name: "Spark",
    scope: "personal",
    description: {
      ko: "레퍼런스 수집, 녹음, 영상 편집과 주간 쇼츠 제작을 지원하는 Mac 앱입니다. 브랜드별로 게시물과 성과를 관리할 수 있습니다.",
      en: "Edit video to match your narration, create weekly Shorts and manage each brand’s channels on Mac.",
    },
  },
  {
    piece: "xref",
    name: "xref",
    scope: "personal",
    description: {
      ko: "디자인 레퍼런스와 메모를 함께 모아요. 내 AI가 메모를 읽고 지금 하는 작업에 맞는 레퍼런스를 골라줘요.",
      en: "Save design references with a note about what caught your eye. Your AI uses those notes to find examples for your next project.",
    },
  },
  {
    piece: "seed",
    name: "SEED Design System",
    scope: "karrot",
    section: "work-seed-site",
  },
] as const;

export type Project = (typeof projects)[number]["piece"];
export type ProjectLanguage = "ko" | "en";

export const personal = projects.filter(({ scope }) => scope === "personal");

export const projectsHref = (lang: ProjectLanguage) =>
  lang === "en" ? "/en/projects" : "/projects";
export const portfolioHref = (lang: ProjectLanguage) =>
  lang === "en" ? "/en/portfolio" : "/portfolio";

const findProject = (piece: Project) => projects.find((p) => p.piece === piece)!;

export function projectHref(piece: Project, lang: ProjectLanguage = "ko") {
  const root = findProject(piece).scope === "personal" ? projectsHref(lang) : portfolioHref(lang);
  return `${root}/${piece}`;
}

export function projectNavigation(piece: Project, lang: ProjectLanguage) {
  const current = findProject(piece);
  const en = lang === "en";
  if (current.scope === "karrot") {
    return {
      name: current.name,
      back: {
        href: `${portfolioHref(lang)}/#${current.section}`,
        label: en ? "Portfolio" : "포트폴리오",
      },
      next: null,
    };
  }
  return {
    name: current.name,
    back: { href: `${projectsHref(lang)}#${piece}`, label: en ? "Projects" : "프로젝트" },
    next: personal[(personal.indexOf(current) + 1) % personal.length],
  };
}
