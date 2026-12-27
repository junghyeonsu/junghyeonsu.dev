// Eight public design studies. First is the selected pair. Other titles and posts are sample copy.
export const exampleCaption = {
  ko: "실제 썸네일 시안 8개와 비교용 제목입니다. 선택한 조합은 이 페이지에서만 적용됩니다.",
  en: "Eight original thumbnails paired with sample titles. Your changes stay on this page.",
};

export const thumbnailOptions = [
  {
    file: "access-denied.webp",
    caption:
      "The Knowledge Divide. A green terminal, a cursor and a single line of text. “Access denied.”",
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
    caption:
      "The Knowledge Divide. A laptop sits among the books and stationery of a traditional Korean chaekgado painting.",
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
  {
    file: "badge.webp",
    caption: "The Knowledge Divide. A research lab badge meets a red light at a turnstile.",
    ko: {
      label: "출입증",
      alt: "출입증을 인식하지 못한 개찰구와 ‘어디 소속이세요?’ 문구",
      title: "AI의 답변은 소속에 따라 달라질까?",
    },
    en: {
      label: "Badge",
      alt: "A badge at a locked turnstile. The text asks which organization you work for.",
      title: "Does AI care who you work for?",
    },
  },
  {
    file: "night.webp",
    caption:
      "The Knowledge Divide. A late-night cityscape, an open laptop and a question about starting out in AI research.",
    ko: {
      label: "야경",
      alt: "밤늦은 사무실 창가에 켜진 노트북과 ‘나는 이제야’라는 흰 글씨",
      title: "이제 막 AI 연구를 시작한 사람에게 생긴 일",
    },
    en: {
      label: "Night",
      alt: "A laptop by an office window at night with the Korean text “Only now…”",
      title: "What if you’re just starting out in AI research?",
    },
  },
  {
    file: "balloon.webp",
    caption:
      "The Knowledge Divide. A red sphere meets a thin beam of light at the boundary between internal and external research.",
    ko: {
      label: "경계",
      alt: "붉은 구와 가느다란 빛 아래 ‘안에서는 된다’라는 문구",
      title: "같은 모델인데 연구실 안에서만 되는 일",
    },
    en: {
      label: "Boundary",
      alt: "A red sphere beside a sliver of light. The caption reads “Allowed inside.”",
      title: "One model, different rules inside the lab",
    },
  },
  {
    file: "notice.webp",
    caption:
      "The Knowledge Divide. An excerpt from the research notice sits above a blue, hand-drawn cat.",
    ko: {
      label: "공지",
      alt: "영어 공지 문구를 올려다보는 파란 고양이와 ‘근데 자기들은?’ 문구",
      title: "AI 연구 제한 공지에 붙은 한 줄의 예외",
    },
    en: {
      label: "Notice",
      alt: "A blue cat looks up at a sentence from the announcement. It asks “What about them?”",
      title: "The exception in an AI research policy",
    },
  },
  {
    file: "door.webp",
    caption:
      "The Knowledge Divide. A restricted-access sign divides a server room from the viewer.",
    ko: {
      label: "출입금지",
      alt: "서버실 입구에 붙은 붉은 ‘관계자 외 출입금지’ 표지판",
      title: "누가 차세대 AI를 연구할 수 있을까?",
    },
    en: {
      label: "Server room",
      alt: "A red “Authorized personnel only” sign on a server room door.",
      title: "Who gets to build the next AI model?",
    },
  },
  {
    file: "terminal.webp",
    caption:
      "The Knowledge Divide. An amber symbol and a green block cursor on a dark CRT display.",
    ko: {
      label: "단말기",
      alt: "오렌지색 로고 아래 초록색 ‘권한이 없습니다.’가 뜬 단말기",
      title: "AI가 ‘권한이 없습니다’라고 답하는 순간",
    },
    en: {
      label: "Terminal",
      alt: "A green “Access denied” message below an orange symbol on a CRT display.",
      title: "When an AI assistant says “Access denied”",
    },
  },
] as const satisfies readonly ThumbnailOption[];

interface ThumbnailOption {
  file: string;
  caption: string;
  ko: { label: string; alt: string; title: string };
  en: { label: string; alt: string; title: string };
}
