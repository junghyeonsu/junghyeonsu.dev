// Full windows open in the image viewer, separately from the interactive examples.
export const screens = {
  workflow: {
    file: "weekly.webp",
    ko: ["쇼츠 편집 화면", "매주 금요일 오후 6시로 예약한 쇼츠와 이번 주에 고른 영상 세 편"],
    en: [
      "Shorts editor",
      "A Short scheduled for Fridays at 6 p.m. and the three clips for this week",
    ],
  },
  script: {
    file: "stills/script.png",
    ko: ["대본 화면", "〈한 판 더〉의 말투를 설정하고 대본 수정을 요청하는 화면"],
    en: ["Script view", "Tone settings and a request to revise the script for One More Round"],
  },
  voice: {
    file: "window-voice.webp",
    ko: ["녹음 화면", "지금 읽을 문장을 밝게 표시한 녹음 화면"],
    en: ["Recording view", "The current line highlighted in the recording view"],
  },
  edit: {
    file: "board.webp",
    ko: [
      "편집 화면",
      "4분 45초짜리 〈지식 신분제〉를 75개 장면으로 펼친 편집 화면과 에이전트의 주석 21개",
    ],
    en: [
      "Editing view",
      "The Knowledge Divide runs 4:45. All 75 shots are visible in Spark, with 21 notes on the right.",
    ],
  },
  reference: {
    file: "stills/covers.png",
    ko: ["레퍼런스 화면", "채널에 레퍼런스로 저장해 둔 썸네일 여섯 장"],
    en: ["References", "Six thumbnails saved as references for the channel"],
  },
  covers: {
    file: "stills/publishing.webp",
    ko: [
      "실제 공개 화면 보기",
      "〈지식 신분제〉의 썸네일 후보 네 장과 유튜브 목록에 놓인 초록색 ‘권한이 없습니다.’ 시안",
    ],
    en: [
      "View the Publish screen",
      "Spark’s Publish view shows four thumbnails for The Knowledge Divide. The selected one reads “Access denied” in green.",
    ],
  },
} as const;
