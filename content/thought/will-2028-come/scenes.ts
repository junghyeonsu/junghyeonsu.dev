const companies = {
  "GPT-Ada": "OpenAI",
  "GPT-6.3 Astra": "OpenAI",
  "Kling 4.5": "Kuaishou",
  "Opus 5.6": "Anthropic",
} as const;

type Source = {
  by: string;
  url: string;
  work: string;
  subtitles?: string;
};

type Shot = {
  id: string;
  title: string;
  alt: string;
};

type Film = Shot & { caption: keyof typeof companies; source: Source; playUrl?: string };
type Work = Shot & { caption: string; source?: never };
export type StreamClip = Shot & { caption?: never; source: Source };
export type Scene = Film | Work | StreamClip;

export function companyOf(scene: Scene) {
  return scene.source && scene.caption ? companies[scene.caption] : undefined;
}

export const films: Film[] = [
  {
    id: "ridge",
    title: "능선에 올라선 순간",
    caption: "GPT-Ada",
    alt: "피켈을 찍고 눈벽을 넘자 능선 너머로 산봉우리들이 펼쳐진다.",
    source: {
      by: "OpenAI",
      url: "https://openai.com/index/animating-worlds/#closing-film",
      work: "Animating worlds",
    },
  },
  {
    id: "afterlight",
    title: "물 빠진 수영장",
    caption: "GPT-6.3 Astra",
    playUrl: "https://afterlight-piscine-des-ormes.openai.chatgpt.site/",
    alt: "비어 있는 실내 수영장 바닥에 고인 물 위로 창문이 비친다.",
    source: {
      by: "Thomas Ricouard",
      url: "https://x.com/Dimillian/status/2131676819099361417",
      work: "Afterlight",
    },
  },
  {
    id: "stones",
    title: "등에 짊어진 말들",
    caption: "Kling 4.5",
    alt: "사람들이 쏟아 낸 말이 붉은 돌로 변해 주인공의 등에 쌓인다.",
    source: {
      by: "@XinWEN2001",
      url: "https://x.com/XinWEN2001/status/2136444926254563384",
      work: "Less Mean, More Light",
    },
  },
  {
    id: "surf",
    title: "파도 속으로",
    caption: "Opus 5.6",
    alt: "서퍼가 머리 위로 말려 들어오는 파도 안쪽을 가로지른다.",
    source: {
      by: "Leo",
      url: "https://x.com/Leo_Elory/status/2135137966590984366",
      work: "Big wave surfing",
    },
  },
  {
    id: "soundings",
    title: "갈비뼈 아래의 도시",
    caption: "GPT-Ada",
    alt: "택시가 달리는 거리에서 시계탑 위로 올라가자 도시 전체를 감싼 거대한 갈비뼈가 보인다.",
    source: {
      by: "OpenAI",
      url: "https://openai.com/index/animating-worlds/",
      work: "Soundings",
    },
  },
  {
    id: "dream",
    title: "꿈속의 바다",
    caption: "Kling 4.5",
    alt: "파랗고 분홍빛이 도는 물결 사이로 노란빛이 헤엄친다.",
    source: {
      by: "Kling AI",
      url: "https://x.com/Kling_ai/status/2133890621157068831",
      work: "Into the World of Dreams",
    },
  },
];

export const moreFilms: Film[] = [
  {
    id: "nyc",
    title: "자전거로 건너는 뉴욕",
    caption: "Opus 5.6",
    alt: "자전거에 올라 뉴욕 도심과 브루클린 다리를 달린다.",
    source: {
      by: "Anmol Tukrel",
      url: "https://x.com/anmoltukrel/status/2135147978532737435",
      work: "Bike Around NYC",
    },
  },
  {
    id: "dani",
    title: "붉은 실",
    caption: "Kling 4.5",
    alt: "검은 정장을 입은 인물이 붉은 선 사이로 몸을 날린다.",
    source: {
      by: "Danioros",
      url: "https://x.com/Dani__oros/status/2132211524928508017",
      work: "Anime test, day 2",
    },
  },
  {
    id: "lights",
    title: "빛을 쓸수록 줄어드는 목숨",
    caption: "Opus 5.6",
    alt: "어두운 숲에서 주인공이 등불로 적을 물리친다. 남은 빛이 곧 체력이다.",
    source: {
      by: "Thareek Anvar M",
      url: "https://x.com/m_thareek/status/2136735898889035930",
      work: "Last Light",
    },
  },
  {
    id: "miami",
    title: "마이애미 해변 도로",
    caption: "GPT-Ada",
    alt: "야자수가 늘어선 해변 도로에서 자동차가 차들 사이를 빠져나간다.",
    source: {
      by: "Higgsfield",
      url: "https://x.com/higgsfield_ai/status/2135044268607815852",
      work: "Palm Heat",
    },
  },
  {
    id: "chase",
    title: "찻잔에서 골목으로",
    caption: "Kling 4.5",
    alt: "허공을 도는 찻잔을 따라가던 시점이 골목에서 뛰어오르는 인물의 발밑으로 옮겨 간다.",
    source: {
      by: "Kling AI",
      url: "https://x.com/Kling_ai/status/2133886621477220521",
      work: "Anime at Full Throttle",
    },
  },
  {
    id: "fold",
    title: "친구가 다리가 되는 게임",
    caption: "Opus 5.6",
    alt: "주황색 캐릭터가 다리처럼 몸을 쭉 펴면 청록색 캐릭터가 건너간다.",
    source: {
      by: "Noah Santoni",
      url: "https://x.com/TheArk_Master/status/2136631253671530668",
      work: "Fold Buddies",
    },
  },
];

export const work: Work[] = [
  {
    id: "atlas",
    title: "Atlas",
    caption: "앱 화면 지도",
    alt: "지도를 펼쳐 동네생활을 확대한다. 글쓰기 버튼을 누른 뒤 게시글 주제를 고르기까지 거치는 화면이 이어진다.",
  },
  {
    id: "bud",
    title: "Bud",
    caption: "검토 에이전트",
    alt: "동영상 버튼은 있는데 영상을 고를 화면이 없다. 에이전트가 짚은 곳을 고치고 다시 검사하자 초록색 체크가 뜬다.",
  },
  {
    id: "form",
    title: "당근폼",
    caption: "설문 응답 분석",
    alt: "예시 설문에서 몇 명이 응답을 시작했는지 살펴보고 어느 문항에서 몇 명이 나갔는지 확인한다.",
  },
  {
    id: "assets",
    title: "에셋타운",
    caption: "창고와 아이콘 검색",
    alt: "눈사람을 겨울 캠페인 폴더에 담는다. 아이콘 검색창에 하트를 그리자 모양이 비슷한 아이콘이 모인다.",
  },
  {
    id: "charts",
    title: "SEED Charts",
    caption: "차트 라이브러리",
    alt: "서울 지도에서 주황색으로 칠한 송파구가 차트에 따라 막대와 사각형, 점과 선으로 바뀐다.",
  },
  {
    id: "agent",
    title: "SEED Agent",
    caption: "에이전트 디자인 시스템",
    alt: "10만 원 안쪽으로 의자를 찾아 달라고 하자 에이전트가 후보 128개 중 세 개를 골라 보여준다.",
  },
];
