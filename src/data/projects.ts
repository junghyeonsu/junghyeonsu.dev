export type Tone =
  | "orange"
  | "green"
  | "graphite"
  | "blue"
  | "purple"
  | "butter"
  | "oxblood"
  | "pink";

// Order here controls the index and the next project on each detail page.
export const projects = [
  {
    piece: "spark",
    name: "Spark",
    scope: "personal",
    description: {
      ko: "대본을 읽으면 에이전트가 목소리에 맞춰 영상을 편집해요. 제목과 썸네일까지 한곳에서 고르는 Mac 앱이에요.",
      en: "Read your script aloud. Spark cuts the video to your voice and lets you try out titles and thumbnails on your Mac.",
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
    description: {
      ko: "당근의 디자인 시스템이에요. React와 Lynx용 컴포넌트를 만들고, 리브랜딩에 맞춰 웹사이트를 개편했어요.",
      en: "Karrot’s design system. I built React and Lynx components and redesigned the site to match our new brand.",
    },
  },
] as const;

export type Project = (typeof projects)[number]["piece"];
export type ProjectLanguage = "ko" | "en";

export const personal = projects.filter(({ scope }) => scope === "personal");

export const projectsHref = (lang: ProjectLanguage) =>
  lang === "en" ? "/en/projects" : "/projects";
export const projectHref = (piece: Project, lang: ProjectLanguage = "ko") =>
  `${projectsHref(lang)}/${piece}`;
