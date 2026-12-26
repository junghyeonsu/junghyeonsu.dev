// Both pairings come from the One More Round outline. These are examples, not a published feed.
export const exampleCaption = {
  ko: "〈한 판 더〉를 기획할 때 쓴 제목과 썸네일로 만든 예시예요.",
  en: "These sample titles and thumbnails are from the outline for One More Round.",
};

export const thumbnailOptions = [
  {
    file: "02-B.jpg",
    ko: {
      alt: "같은 룰 다른 게임. 나란히 놓인 A와 B 키캡",
      title: "똑같이 4.87m인데, 왜 한쪽만 더 아까울까?",
    },
    en: {
      alt: "Two keycaps marked A and B under the words Same rules, different games",
      title: "Both throws went 4.87 m. Why does only one feel like a near miss?",
    },
  },
  {
    file: "02-A.jpg",
    ko: {
      alt: "한 판 더라고 적힌 주황색 엔터 키",
      title: "‘한 판 더’를 누르게 만들면 좋은 게임일까?",
    },
    en: {
      alt: "An orange Enter key marked One more round",
      title: "Is a game good if it makes you want one more round?",
    },
  },
] as const satisfies readonly [ThumbnailOption, ThumbnailOption];

interface ThumbnailOption {
  file: string;
  ko: { alt: string; title: string };
  en: { alt: string; title: string };
}
