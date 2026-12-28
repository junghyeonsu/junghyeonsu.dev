import reset from "./reset.ko.vtt?url";
import type { StreamClip } from "./scenes";

export const games: StreamClip[] = [
  {
    id: "x-rolly",
    title: "Rolly",
    alt: "생쥐가 치즈를 굴리면서 구름 위에 떠 있는 발판을 건너간다.",
    source: {
      by: "@xQc_dailyy",
      url: "https://x.com/xQc_dailyy/status/2135212480498639228",
      work: "Rolly를 두 모델에 똑같이 부탁해 봤다",
    },
  },
  {
    id: "x-rootfall",
    title: "Rootfall",
    alt: "숲에서 나무 괴물과 싸운다. 바닥에 붉은 원이 그려지더니 불길이 솟는다.",
    source: {
      by: "@alexmichael",
      url: "https://x.com/alexmichael/status/2136967606904955375",
      work: "Rootfall 보스전",
    },
  },
  {
    id: "x-pong",
    title: "Pong Master",
    alt: "탁구대 뒤에서 몸을 좌우로 움직이며 상대의 공을 받아친다.",
    source: {
      by: "@alexmichael",
      url: "https://x.com/alexmichael/status/2133018383402598758",
      work: "Pong Master를 직접 해 보는 xQc",
    },
  },
  {
    id: "x-office",
    title: "에이전트 사무실",
    alt: "사무실을 위에서 내려다본다. 책상을 고르면 그 자리에서 일하는 에이전트의 작업 내역이 뜬다.",
    source: {
      by: "@konemuted",
      url: "https://x.com/konemuted/status/2135611630579011809",
      work: "에이전트들은 일을 잘하고 있을까?",
    },
  },
  {
    id: "x-studio",
    title: "사무실 둘러보기",
    alt: "이번에는 사무실 안을 직접 걸어 다닌다. Hank를 만드는 방에는 에이전트들이 모니터 앞에 앉아 있다.",
    source: {
      by: "@alexmichael",
      url: "https://x.com/alexmichael/status/2137067172404789353",
      work: "Hank 팀을 찾아간 xQc",
    },
  },
  {
    id: "x-fire",
    title: "작업 보고서",
    alt: "에이전트가 보고서에 올린 모닥불과 잠시 뒤 Rootfall을 켰을 때 나온 캐릭터 선택 화면을 이어 붙였다.",
    source: {
      by: "xQc Gaming",
      url: "https://www.youtube.com/watch?v=1px6TSbWnhk&t=14046s",
      work: "보고서에 있던 모닥불이 게임에 나온다",
    },
  },
];

export const moreGames: StreamClip[] = [
  {
    id: "x-limit",
    title: "리셋 한 번만 더",
    alt: "Claude 주간 한도를 다 쓴 xQc가 리셋을 한 번만 더 달라고 조른다. 18초쯤 사용량 화면이 나온다.",
    source: {
      by: "@alexmichael",
      url: "https://x.com/alexmichael/status/2137053063646953868",
      work: "리셋 한 번만 더 해 주면 안 돼요?",
      subtitles: reset,
    },
  },
  {
    id: "x-leap",
    title: "Rolly의 통조림",
    alt: "겨우 통조림 위로 올라간 생쥐가 바로 다음 점프에서 떨어진다.",
    source: {
      by: "@konemuted",
      url: "https://x.com/konemuted/status/2136342557785546973",
      work: "겨우 올라왔는데",
    },
  },
  {
    id: "x-kitchen",
    title: "또 다른 Rolly",
    alt: "똑같이 치즈를 타는 생쥐가 이번에는 식탁 위에서 뒤집개를 발판 삼아 그릇 사이를 건넌다.",
    source: {
      by: "@xQc_dailyy",
      url: "https://x.com/xQc_dailyy/status/2135212480498639228",
      work: "같은 프롬프트로 만든 또 다른 Rolly",
    },
  },
  {
    id: "x-capture",
    title: "모션 캡처",
    alt: "xQc가 방 한가운데서 모션 캡처 슈트를 입고 탁구 동작을 녹화한다.",
    source: {
      by: "@yoxics",
      url: "https://x.com/yoxics/status/2133003592240161261",
      work: "탁구 게임에 쓸 동작을 직접 찍는다",
    },
  },
  {
    id: "x-tired",
    title: "자다 깨서도",
    alt: "자다가도 프롬프트를 쓰려고 깬다는 얘기를 하며 xQc가 얼굴을 두 손으로 감싼다.",
    source: {
      by: "@alexmichael",
      url: "https://x.com/alexmichael/status/2136961879444439252",
      work: "자다 깨서도 프롬프트를 쓰는 xQc",
    },
  },
  {
    id: "x-wall",
    title: "자리마다 다른 화면",
    alt: "사무실을 돌아다니며 에이전트들의 모니터에 띄워진 게임 화면을 하나씩 들여다본다.",
    source: {
      by: "@bloomjpg",
      url: "https://x.com/bloomjpg/status/2137059735203418442",
      work: "누가 어느 화면을 만들고 있을까?",
    },
  },
];
