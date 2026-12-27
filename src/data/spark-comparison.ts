// Two title and thumbnail pairs from the same edit. The first is the one picked in Spark.
export const exampleCaption = {
  ko: "〈지식 신분제〉의 실제 썸네일 시안입니다. 변경 사항은 이 페이지에만 적용됩니다.",
  en: "These are drafts for The Knowledge Divide. Your changes stay on this page.",
};

export const thumbnailOptions = [
  {
    file: "access-denied.webp",
    ko: {
      label: "초록 모니터",
      alt: "모니터에 초록색으로 빛나는 ‘권한이 없습니다.’ 문구와 그 뒤로 희미하게 보이는 클로드 로고",
      title: "AI한테 같은 걸 물어도 누군가는 답을 못 받는다",
    },
    en: {
      label: "Monitor",
      alt: "Green lettering on a monitor reads “Access denied.” A faint Claude logo sits behind it.",
      title: "We ask AI the same question. Only some of us get an answer.",
    },
  },
  {
    file: "bookshelf.webp",
    ko: {
      label: "책가도",
      alt: "책가도 속 책 더미 위에 놓인 노트북과 클로드 로고, 세로로 적힌 ‘지식 신분제’",
      title: "AI 앞에서 우리는 평등할까?",
    },
    en: {
      label: "Bookshelf",
      alt: "A laptop with the Claude logo sits among stacks of books in a traditional Korean painting. The lettering reads “The Knowledge Divide.”",
      title: "Are we all equal when it comes to AI?",
    },
  },
] as const satisfies readonly [ThumbnailOption, ThumbnailOption];

interface ThumbnailOption {
  file: string;
  ko: { label: string; alt: string; title: string };
  en: { label: string; alt: string; title: string };
}
