// Real Spark windows, captured offline with short public labels in place of the private script.
export const screens = {
  edit: {
    file: "screens/overview.webp",
    ko: [
      "펼쳐 보기",
      "〈지식 신분제〉 64장면과 검토할 다섯 지점. 대본은 장면 이름으로 요약했습니다.",
    ],
    en: [
      "Storyboard",
      "The 64-shot cut of The Knowledge Divide with five review points. Shot names stand in for the script.",
    ],
  },
  sources: {
    file: "screens/sources.webp",
    ko: [
      "자료 화면 보기",
      "초안 87줄 중 58줄에 찾은 영상·링크 58개와 원문·이미지 180개. 자료의 용도와 대사를 함께 확인합니다.",
    ],
    en: [
      "View source library",
      "The source library for the 87-line draft, with possible matches for 58 lines, 58 videos and links, and 180 documents and images.",
    ],
  },
  social: {
    file: "screens/social.webp",
    ko: [
      "Threads·X 편집 화면",
      "유튜브 영상과 연결한 썸네일, Threads 한국어 원고와 X 영어 원고를 관리하는 화면. 게시물은 공개용 예시입니다.",
    ],
    en: [
      "View Threads and X editor",
      "Edit a Korean Threads post and an English X draft linked to the same video and thumbnail. Sample copy is shown.",
    ],
  },
  voice: {
    file: "screens/voice.webp",
    ko: [
      "더빙 화면 보기",
      "문서 인용 장면과 대사, 호흡, 각 줄의 녹음 상태를 한 화면에 표시한 더빙 예시",
    ],
    en: [
      "View dubbing screen",
      "Dubbing view with the source, current line, pacing and recorded takes.",
    ],
  },
  workflow: {
    file: "screens/planner.webp",
    ko: [
      "쇼츠 편집 화면",
      "설산 등반으로 시작하는 56초 주간 쇼츠. 주제와 수집 주기, 클립마다 다른 시작점과 길이를 설정합니다.",
    ],
    en: [
      "Shorts workflow",
      "A 56-second Short starting on a snowy ridge, with a weekly schedule, source credits and clip timings.",
    ],
  },
  reference: {
    file: "stills/covers.png",
    ko: ["레퍼런스 화면 보기", "채널에 레퍼런스로 저장한 썸네일 여섯 장"],
    en: ["View reference library", "Six thumbnails saved as references for the channel."],
  },
  covers: {
    file: "stills/publishing.webp",
    ko: [
      "썸네일 화면 보기",
      "〈지식 신분제〉의 썸네일 시안과 유튜브 목록에 놓인 초록색 ‘권한이 없습니다.’ 시안",
    ],
    en: [
      "View publishing screen",
      "Thumbnail drafts in Spark and the selected green “Access denied” design in the feed.",
    ],
  },
} as const;
