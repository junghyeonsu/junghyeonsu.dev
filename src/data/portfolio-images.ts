import ai from "@/assets/portfolio/ai-direction.webp";
import home from "@/assets/portfolio/asset-town-home.webp";
import charts from "@/assets/portfolio/charts.webp";
import color from "@/assets/portfolio/color.png";
import follow from "@/assets/portfolio/follow.png";
import migration from "@/assets/portfolio/how-seed-evolved.webp";
import preview from "@/assets/portfolio/icon-preview.png";
import icona from "@/assets/portfolio/icona.webp";
import lynx from "@/assets/portfolio/lynx.webp";
import dark from "@/assets/portfolio/screen-dark.webp";
import buttons from "@/assets/portfolio/seed-button-states.webp";
import components from "@/assets/portfolio/seed-component-overview.webp";
import seed from "@/assets/portfolio/seed-screen.webp";
import type { Picture } from "@/lib/media";
import sprouting from "../../content/design-system/sprouting/cover.webp";
import type { work } from "./portfolio";

// The index and the full-size viewer share sources. Keep existing public image URLs stable.
const photos = {
  assets: "/portfolio/asset-town-figma-plugin.webp",
  storage: "/portfolio/asset-storage-figma-plugin.webp",
  form: "/portfolio/karrot-form.webp",
  bread: "/portfolio/bread-game-season-2.webp",
  brand: "/portfolio/daangn-rebranding-landing-page.webp",
} as const;

export const covers = {
  assets: home,
  follow,
  atlas: dark,
  surveys: photos.form,
  kapture: buttons,
  "seed-site": "/projects/seed/keyboard.webp",
  "seed-lynx": lynx,
  "seed-doctor": ai,
  "seed-react": sprouting,
  migration,
  charts,
  growth: photos.bread,
  rebrand: photos.brand,
} satisfies Record<keyof typeof work, Picture>;

export const workGalleries = (en: boolean) => ({
  workbench: [
    {
      id: "e-icon-color",
      image: color,
      caption: en ? "Testing color and size variations" : "물병 아이콘의 색상과 크기 비교",
      alt: en
        ? "A bottle icon changes from orange to blue, with a dark preview and a 24-pixel version."
        : "주황색 물병 아이콘을 파란색으로 바꾸고 어두운 배경과 24픽셀 크기에서 비교한 모습",
    },
    {
      id: "e-icon-preview",
      image: preview,
      caption: en ? "Previewing an icon in lists and tabs" : "목록과 탭에서 비교한 캠핑카 아이콘",
      alt: en
        ? "The camper icon appears in a list, filter and tab bar on light and dark backgrounds."
        : "캠핑카 아이콘이 밝은 화면과 어두운 화면의 목록, 필터, 하단 탭에 놓인 모습",
    },
  ],
  icona: [
    {
      id: "e-icona-workflow",
      image: icona,
      caption: en
        ? "Original Icona workflow · Figma to GitHub"
        : "초기 Icona · Figma에서 GitHub로 아이콘 배포",
      alt: en
        ? "A Figma frame of icons sits beside the Icona plugin used to publish them."
        : "아이콘을 모은 Figma 프레임과 선택한 아이콘을 배포하는 Icona 플러그인",
    },
  ],
  assets: [
    {
      id: "e-at-figma",
      alt: en
        ? "Asset Town shows a grid of illustrations, including a book, a boot and parcels."
        : "Asset Town에서 책과 등산화, 택배 상자 일러스트를 격자로 보여 주는 화면",
      image: photos.assets,
      caption: en ? "Asset Town · Original Figma plugin" : "초기 Asset Town 플러그인",
    },
    {
      id: "e-storage-figma",
      alt: en
        ? "Asset Storage previews a SEED design and offers WebP or PNG export."
        : "Asset Storage에서 SEED 이미지를 미리 보고 WebP나 PNG를 고르는 화면",
      image: photos.storage,
      caption: en ? "Asset Storage · Export" : "Asset Storage · 내보내기",
    },
  ],
  follow: [
    {
      id: "e-follow-plan",
      image: follow,
      caption: en
        ? "Choosing which repositories to update · Sample data"
        : "저장소별로 코드 변경 여부를 고르는 화면 · 예시 데이터",
      alt: en
        ? "Follow shows checks for two sample repositories. Only one is selected for migration."
        : "Follow에서 예제 저장소 두 곳의 검사 결과를 확인하고 한 곳만 수정 대상으로 선택한 모습",
    },
  ],
  surveys: [
    {
      id: "e-survey-webview",
      alt: en
        ? "A game survey with five rating choices, a comment box and a screenshot upload."
        : "붕어빵 게임 설문에서 만족도를 1~5점으로 고르고 의견과 스크린샷을 보내는 화면",
      image: photos.form,
      caption: en ? "Karrot Form · Game feedback" : "Karrot Form · 게임 만족도 설문",
    },
  ],
  buttons: [
    {
      id: "e-seed-button-states",
      image: buttons,
      caption: en
        ? "SEED button states · FEConf 2026"
        : "색상과 상태에 따라 달라지는 SEED 버튼 · FEConf 2026",
      alt: en
        ? "SEED buttons in several colors, each shown at rest, pressed, loading and disabled."
        : "같은 버튼의 기본, 눌림, 로딩, 비활성 상태를 색상별로 나란히 놓은 표",
    },
  ],
  identity: [
    {
      id: "e-seed-identity",
      image: seed,
      caption: en
        ? "Finding the SEED mark in the spaces between components"
        : "당근 화면 속 여백에서 가져온 SEED의 모양",
      alt: en
        ? "The orange SEED mark sits between familiar buttons, cards and UI elements from Karrot."
        : "당근 앱의 버튼과 카드 사이에 주황색 SEED 로고가 놓인 브랜드 이미지",
    },
  ],
  doctor: [
    {
      id: "e-seed-ai",
      image: ai,
      caption: en
        ? "Design systems and AI · SEED editorial artwork"
        : "디자인 시스템과 AI · SEED 팀의 글 표지",
      alt: en
        ? "An orange backdrop frames a laptop with design principles written as code."
        : "밝은 주황색 배경에 놓인 노트북 화면에 디자인 시스템의 원칙과 판단을 코드로 표현한 이미지",
    },
  ],
  charts: [
    {
      id: "e-seed-charts",
      image: charts,
      caption: en
        ? "SEED Charts · Maps, distributions and trends"
        : "지도와 분포, 추이를 표현한 SEED Charts 시안",
      alt: en
        ? "Twelve prototype charts include a map of Seoul’s districts, an area chart and a heatmap."
        : "서울 자치구 지도와 영역 그래프, 히트맵을 포함한 열두 가지 차트 예시",
    },
  ],
  components: [
    {
      id: "e-seed-components",
      image: components,
      caption: en ? "The component collection · FEConf 2026" : "SEED 컴포넌트 모음 · FEConf 2026",
      alt: en
        ? "A collection of SEED components including buttons, input fields, toggles and color samples."
        : "버튼, 입력 필드, 토글, 색상 표본을 한눈에 볼 수 있게 정리한 SEED 컴포넌트 모음",
    },
  ],
  migration: [
    {
      id: "e-seed-migration",
      image: migration,
      caption: en
        ? "Cover of the SEED team’s story about the redesign"
        : "SEED의 변화를 소개한 글 표지",
      alt: en
        ? "Directional road signs and an orange SEED sign against a blue sky."
        : "파란 하늘 아래 방향이 다른 표지판과 주황색 SEED 팻말이 하나의 기둥에 붙어 있는 사진",
    },
  ],
  bread: [
    {
      id: "e-bread-game-season1",
      image: "/portfolio/bread-game-season-1.webp",
      caption: en ? "Season 1" : "시즌 1",
      alt: en
        ? "Bread Game, season 1. Tiny loaves and +1 markers pop out of a large loaf."
        : "식빵게임 시즌 1. 식빵을 누른 자리에 작은 빵과 +1 표시가 떠오르는 화면",
    },
    {
      id: "e-bread-game-season2",
      image: photos.bread,
      caption: en ? "Season 2" : "시즌 2",
      alt: en
        ? "Bread Game, season 2. A fried egg sits on a loaf floating above the clouds."
        : "식빵게임 시즌 2. 구름 위에 떠 있는 식빵에 달걀 프라이를 얹은 모습",
    },
    {
      id: "e-bread-game-season3",
      image: "/portfolio/bread-game-season-3.webp",
      caption: en ? "Season 3" : "시즌 3",
      alt: en
        ? "Bread Game, season 3. Small golden pastries surround a large fish-shaped pastry in the snow."
        : "식빵게임 시즌 3. 눈 내리는 밤에 황금빛 붕어빵이 작은 붕어빵에 둘러싸인 모습",
    },
  ],
  numbers: [
    {
      id: "e-number-game-season1",
      image: "/portfolio/number-game-season-1.webp",
      caption: en ? "Season 1" : "시즌 1",
      alt: en
        ? "Number Game, season 1. Confetti and a pixel puppy celebrate a correct guess of five."
        : "숫자게임 시즌 1. 정답 5를 맞히자 색종이와 픽셀 강아지가 나타난 화면",
    },
    {
      id: "e-number-game-season2",
      image: "/portfolio/number-game-season-2.webp",
      caption: en ? "Season 2" : "시즌 2",
      alt: en
        ? "Number Game, season 2. A hint above the number nine suggests a lower guess."
        : "숫자게임 시즌 2. 숫자 9 위에 조금 낮춰 보라는 힌트가 나타난 화면",
    },
  ],
  brand: [
    {
      id: "e-landing-page",
      image: photos.brand,
      caption: en ? "The new Korean wordmark" : "새 이름을 소개한 캠페인 첫 화면",
      alt: en
        ? "Colorful shapes frame the new orange Korean wordmark, 당근."
        : "주황색 당근 로고를 노랑, 초록, 분홍, 파랑 도형이 둘러싼 모습",
    },
  ],
});
