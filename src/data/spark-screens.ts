// Each photo has its own framing on a phone. The viewer always opens the full window.
export const screens = [
  {
    id: "workflow",
    file: "weekly.webp",
    size: [2880, 1960],
    ko: {
      label: "워크플로",
      caption: "주제와 요일을 정해 두면 에이전트가 매주 쇼츠 한 편을 만들어요.",
      alt: "매주 금요일 오후 6시로 예약한 쇼츠와 이번 주에 고른 영상 세 편",
    },
    en: {
      label: "Workflow",
      caption: "Choose a topic and a schedule. Your agent makes a Short every week.",
      alt: "A Short scheduled for Fridays at 6 p.m. with three clips for this week",
    },
  },
  {
    id: "script",
    file: "stills/script.png",
    size: [1496, 932],
    ko: {
      label: "대본",
      caption: "어떤 영상을 만들지 적어 두면 에이전트가 자료를 찾아 대본 초안을 써요.",
      alt: "〈한 판 더〉의 말투를 설정하고 대본 수정을 요청하는 화면",
    },
    en: {
      label: "Script",
      caption: "Your agent finds sources and drafts a script from your notes.",
      alt: "Tone settings and a request to revise the script for One More Round",
    },
  },
  {
    id: "voice",
    file: "window-voice.webp",
    size: [2800, 1800],
    ko: {
      label: "녹음",
      caption: "읽는 속도에 맞춰 대본이 올라와요. 틀린 문장만 다시 녹음할 수 있어요.",
      alt: "지금 읽을 문장을 밝게 표시한 녹음 화면",
    },
    en: {
      label: "Voice",
      caption: "The script scrolls as you speak. You can retake a single line.",
      alt: "The current line highlighted in the recording view",
    },
  },
  {
    id: "edit",
    file: "board.webp",
    size: [2000, 1090],
    ko: {
      label: "편집",
      caption: "영상 전체를 펼쳐 놓고, 장면별로 에이전트의 제안을 검토해요.",
      alt: "〈지식 신분제〉의 75개 장면과 각 장면에 붙은 대사, 에이전트가 남긴 주석",
    },
    en: {
      label: "Edit",
      caption: "See the whole video at a glance and review your agent’s notes shot by shot.",
      alt: "All 75 shots of The Knowledge Divide with the script and the agent’s notes",
    },
  },
  {
    id: "covers",
    file: "stills/publishing.png",
    size: [1496, 932],
    ko: {
      label: "썸네일",
      caption: "썸네일을 작게 줄여 보고 제목과 영상의 첫마디가 어울리는지 확인해요.",
      alt: "〈한 판 더〉의 썸네일 두 장과 제목 후보를 비교하는 Spark 공개 화면 예시",
    },
    en: {
      label: "Thumbnails",
      caption:
        "Preview the thumbnail at a small size, then check it against the title and opening line.",
      alt: "Two thumbnail options for One More Round in Spark’s publishing view",
    },
  },
] as const;
