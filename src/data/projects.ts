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
    description:
      "대본을 읽고 녹음하면 에이전트가 목소리에 맞춰 영상을 편집해요. 제목과 썸네일까지 한곳에서 고르는 Mac 앱이에요.",
  },
  {
    piece: "xref",
    name: "xref",
    scope: "personal",
    description:
      "디자인 레퍼런스와 메모를 함께 모아요. 내 AI가 메모를 읽고 지금 하는 작업에 맞는 레퍼런스를 골라줘요.",
  },
  {
    piece: "seed",
    name: "SEED Design System",
    scope: "karrot",
    description:
      "당근의 디자인 시스템이에요. React와 Lynx용 컴포넌트를 만들고, 리브랜딩에 맞춰 웹사이트를 개편했어요.",
  },
] as const;

export type Project = (typeof projects)[number]["piece"];
export type ProjectLanguage = "ko" | "en";

export const personal = projects.filter(({ scope }) => scope === "personal");

export const projectHref = (piece: Project, lang: ProjectLanguage = "ko") =>
  `${lang === "en" ? "/en" : ""}/projects/${piece}`;
