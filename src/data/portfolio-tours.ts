import type { ImageMetadata } from "astro";
import brand from "@/assets/portfolio/asset-town-brand.webp";
import folder from "@/assets/portfolio/asset-town-folder.webp";
import home from "@/assets/portfolio/asset-town-home.webp";
import icons from "@/assets/portfolio/asset-town-icons.webp";
import mcp from "@/assets/portfolio/asset-town-mcp.webp";
import traffic from "@/assets/portfolio/asset-town-traffic.webp";
import apps from "@/assets/portfolio/atlas-apps.webp";
import gallery from "@/assets/portfolio/atlas-gallery.webp";
import path from "@/assets/portfolio/atlas-path.webp";
import regions from "@/assets/portfolio/atlas-regions.webp";
import sites from "@/assets/portfolio/atlas-sites.webp";
import changes from "@/assets/portfolio/follow-changes.webp";
import changesMobile from "@/assets/portfolio/follow-changes-mobile.webp";
import checks from "@/assets/portfolio/follow-checks.webp";
import checksMobile from "@/assets/portfolio/follow-checks-mobile.webp";
import files from "@/assets/portfolio/follow-files.webp";
import filesMobile from "@/assets/portfolio/follow-files-mobile.webp";
import migrations from "@/assets/portfolio/follow-migrations.webp";
import migrationsMobile from "@/assets/portfolio/follow-migrations-mobile.webp";
import plan from "@/assets/portfolio/follow-plan.webp";
import planMobile from "@/assets/portfolio/follow-plan-mobile.webp";
import progress from "@/assets/portfolio/follow-progress.webp";
import progressMobile from "@/assets/portfolio/follow-progress-mobile.webp";
import props from "@/assets/portfolio/follow-props.webp";
import propsMobile from "@/assets/portfolio/follow-props-mobile.webp";
import usage from "@/assets/portfolio/follow-usage.webp";
import usageMobile from "@/assets/portfolio/follow-usage-mobile.webp";
import versions from "@/assets/portfolio/follow-versions.webp";
import versionsMobile from "@/assets/portfolio/follow-versions-mobile.webp";
import analysis from "@/assets/portfolio/form-analysis.webp";
import editor from "@/assets/portfolio/form-editor.webp";
import dark from "@/assets/portfolio/screen-dark.webp";
import large from "@/assets/portfolio/screen-large.webp";
import map from "@/assets/portfolio/screen-map.webp";
import type { Picture } from "@/lib/media";

export interface Screen {
  id: string;
  image: Picture;
  mobile?: ImageMetadata;
  title: string;
  caption: string;
  alt: string;
  sample?: boolean;
}

// IDs double as permanent links into each gallery, shared across locales.
export const projectTours = (en: boolean) =>
  ({
    library: {
      name: "Asset Town",
      screens: [
        {
          id: "e-asset-town-home",
          image: home,
          title: en ? "One home for every asset" : "당근의 에셋을 한곳에",
          caption: en
            ? "Search across brand illustrations, product icons and files shared by teammates."
            : "브랜드 일러스트부터 제품 아이콘, 동료가 창고에 올린 파일까지 한 번에 검색해요.",
          alt: en
            ? "Colorful illustrations surround the Asset Town wordmark below the search bar."
            : "색색의 일러스트가 Asset Town 로고를 둘러싸고 위쪽에는 검색창이 있는 첫 화면",
        },
        {
          id: "e-asset-town-brand",
          image: brand,
          title: en ? "Brand assets" : "브랜드 에셋",
          caption: en
            ? "Browse 3D illustrations by category, compare variants or filter for animated assets."
            : "카테고리별로 3D 일러스트를 찾고, 같은 그림의 변형을 비교하거나 모션이 있는 에셋만 골라 봐요.",
          alt: en
            ? "A category filter next to a grid of 3D illustrations, including a globe and calendar."
            : "카테고리 필터 옆에 지구본과 달력 같은 3D 에셋과 변형을 볼 수 있는 링크가 나열된 모습",
        },
        {
          id: "e-asset-town-icons",
          image: icons,
          title: en ? "Icon library" : "아이콘 라이브러리",
          caption: en
            ? "Find outline, filled and multicolor icons and use them through the CDN or packages for React, Lynx and Vue."
            : "선, 채움, 다색 아이콘을 찾아 React, Lynx, Vue용 패키지나 CDN으로 가져다 써요.",
          alt: en
            ? "The icon browser pairs outline and filled versions of the same symbol."
            : "같은 모양의 선 아이콘과 채움 아이콘을 나란히 배치한 시스템 에셋 검색 화면",
        },
        {
          id: "e-asset-town-library",
          image: folder,
          title: en ? "Shared storage" : "에셋 창고",
          caption: en
            ? "Organize campaign files by where they’ll appear, then share the folder with teammates."
            : "캠페인에 쓸 파일을 홈 배너와 앱 알림처럼 쓰임에 따라 폴더로 나눠 동료와 공유해요.",
          alt: en
            ? "A sample winter campaign folder with app notifications, banners and illustrations."
            : "겨울 캠페인의 앱 알림과 홈 배너 폴더 아래에 눈사람과 리본이 보이는 창고 예시",
          sample: true,
        },
        {
          id: "e-asset-town-traffic",
          image: traffic,
          title: en ? "CDN traffic" : "CDN 트래픽",
          caption: en
            ? "Compare requests, data transfer and cache hit rates over time, then see which file formats account for the change."
            : "전송량, 요청 수, 캐시 적중률을 이전 기간과 비교하고 어떤 파일 형식에서 변화가 컸는지 살펴봐요.",
          alt: en
            ? "Sample daily traffic bars, a comparison line and a breakdown by file type."
            : "일별 전송량 막대에 이전 기간을 점선으로 겹치고 파일 형식별 변화를 표시한 예시",
          sample: true,
        },
        {
          id: "e-asset-town-mcp",
          image: mcp,
          title: en ? "MCP usage" : "MCP 사용 통계",
          caption: en
            ? "See which tools agents call most and how often an asset search comes back empty."
            : "에이전트가 어떤 도구를 자주 호출하는지, 에셋을 검색해도 결과가 없는 경우는 얼마나 되는지 봐요.",
          alt: en
            ? "A sample trend line and tables of MCP calls by tool and client."
            : "MCP 호출 추이를 그린 선 그래프 아래로 도구와 호출자별 분포를 정리한 예시",
          sample: true,
        },
      ],
    },
    observability: {
      name: "Follow · SEED Observability",
      screens: [
        {
          id: "e-follow-usage",
          image: usage,
          mobile: usageMobile,
          title: en ? "SEED usage over time" : "월별 SEED 사용량",
          caption: en
            ? "I check how many repos we scanned alongside the usage count. Adding a repo can explain a jump in the chart."
            : "사용량이 갑자기 늘면 그달에 새로 집계한 레포가 있는지도 같이 봐요.",
          alt: en
            ? "A year of component usage, with counts for repos and distinct components above the chart."
            : "1월부터 12월까지의 사용량 그래프 위에 사용 레포 수와 컴포넌트 종류가 나란히 있는 화면",
          sample: true,
        },
        {
          id: "e-follow-changes",
          image: changes,
          mobile: changesMobile,
          title: en ? "Changes by component" : "사용량이 달라진 컴포넌트",
          caption: en
            ? "Between September and December, ActionButton gained 74 uses and InlineBanner lost 52."
            : "9월과 12월을 비교해 보니 ActionButton은 74번 더 쓰였고, InlineBanner는 52번 줄었어요.",
          alt: en
            ? "Blue bars extend right for increases and orange bars extend left for decreases, with counts for each component."
            : "컴포넌트별 사용 횟수가 늘면 오른쪽에 파란 막대가, 줄면 왼쪽에 주황 막대가 표시된 차트",
          sample: true,
        },
        {
          id: "e-follow-props",
          image: props,
          mobile: propsMobile,
          title: en ? "Button variants" : "버튼 스타일별 사용 횟수",
          caption: en
            ? "The variant prop tells us which styles are in use. Here, 118 of 308 buttons use neutralSolid."
            : "버튼 308개 중 118개가 neutralSolid 스타일이에요. 다른 스타일도 variant 값으로 구분해요.",
          alt: en
            ? "The Props panel ranks seven ActionButton variants by their use in code."
            : "Props 패널에서 ActionButton의 일곱 가지 스타일을 사용 횟수순으로 비교하는 화면",
          sample: true,
        },
        {
          id: "e-follow-files",
          image: files,
          mobile: filesMobile,
          title: en ? "From a component to its code" : "버튼을 쓴 파일",
          caption: en
            ? "I can open the product page and checkout code to see how each team uses the same button."
            : "상품 상세와 결제 화면의 코드를 열어 같은 버튼을 어떻게 다르게 쓰는지 확인해요.",
          alt: en
            ? "A list of repos, file paths and counts for ActionButton, starting with ProductDetail.tsx and PaymentFooter.tsx."
            : "상품 상세와 결제 화면을 비롯해 ActionButton을 쓴 파일의 경로와 사용 횟수가 보이는 목록",
          sample: true,
        },
        {
          id: "e-follow-versions",
          image: versions,
          mobile: versionsMobile,
          title: en ? "SEED versions in use" : "월별 SEED 버전 분포",
          caption: en
            ? "The stacked bars show how many repos have picked up each release of the React package."
            : "SEED React의 새 버전이 나온 뒤 몇 개 레포가 업데이트했는지 월별로 봐요.",
          alt: en
            ? "Stacked bars show how many repos use each version of SEED React each month."
            : "월별 막대그래프에서 SEED React 버전별로 레포 수를 색으로 구분한 모습",
          sample: true,
        },
      ],
    },
    migrations: {
      name: "Follow · Migration",
      screens: [
        {
          id: "e-follow-plan",
          image: plan,
          mobile: planMobile,
          title: en ? "Choosing repos to update" : "파일을 교체할 레포 선택",
          caption: en
            ? "Nine repos reference the animation. I left Storybook and the UI tests out of the update."
            : "축하 모션을 쓰는 레포 아홉 곳 중 스토리북과 UI 테스트를 빼고 일곱 곳을 골랐어요.",
          alt: en
            ? "The migration preview shows seven repos selected, with Storybook and UI tests unchecked."
            : "모션 파일을 찾은 레포 목록에서 마지막 두 곳만 선택을 해제한 모습",
          sample: true,
        },
        {
          id: "e-follow-migrations",
          image: migrations,
          mobile: migrationsMobile,
          title: en ? "Migration plans" : "마이그레이션 목록",
          caption: en
            ? "I track changes that span teams, from replacing animations to renaming color tokens."
            : "모션 파일 교체나 컬러 토큰 이름 변경처럼 여러 팀이 함께 진행하는 작업을 모아 봐요.",
          alt: en
            ? "A list of migration plans with open pull requests, merge progress and the date each plan was created."
            : "작업별로 열린 풀 리퀘스트 수와 머지 비율, 만든 날짜를 비교하는 목록",
          sample: true,
        },
        {
          id: "e-follow-progress",
          image: progress,
          mobile: progressMobile,
          title: en ? "Merge status by repo" : "레포별 반영 상태",
          caption: en
            ? "Three of seven changes have merged. The checkout pull request is open with a failing check."
            : "일곱 곳 중 세 곳에서 새 파일을 반영했어요. 결제 화면은 수정안이 올라갔지만 검사를 통과하지 못했어요.",
          alt: en
            ? "Separate columns show execution, pull request and check status for each repo."
            : "레포별로 작업 실행 결과와 풀 리퀘스트 상태, 자동 검사 결과를 구분한 표",
          sample: true,
        },
        {
          id: "e-follow-checks",
          image: checks,
          mobile: checksMobile,
          title: en ? "Checking what failed" : "실패한 검사 확인",
          caption: en
            ? "The build and type check passed. The visual test failed, so I know to check how the animation looks."
            : "빌드와 타입 검사는 통과했지만 화면 비교 테스트가 실패했어요. 모션이 어떻게 보이는지 다시 확인해요.",
          alt: en
            ? "The checkout panel shows a failed visual test above the instructions for replacing the animation."
            : "결제 레포의 화면 비교 테스트 결과 아래에 모션 교체 지침과 완료 기준을 펼친 모습",
          sample: true,
        },
      ],
    },
    screens: {
      name: "Atlas",
      screens: [
        {
          id: "e-atlas-path",
          image: path,
          title: en ? "Following a path" : "화면 사이의 이동 경로",
          caption: en
            ? "Trace a listing back to the home feed, then follow the branches to the photo picker or category list."
            : "홈에서 글쓰기까지 어떻게 들어왔는지, 여기서 사진 선택이나 카테고리로 어떻게 이어지는지 따라가요.",
          alt: en
            ? "The home feed, posting menu and listing editor connected to three possible next screens."
            : "홈 피드, 글쓰기 메뉴, 중고거래 글쓰기 화면과 그다음 갈 수 있는 화면들을 선으로 연결한 경로 예시",
          sample: true,
        },
        {
          id: "e-atlas-gallery",
          image: gallery,
          title: en ? "Screen gallery" : "화면 갤러리",
          caption: en
            ? "Narrow the gallery to a service or component to see how it appears across the app."
            : "서비스를 고르거나 컴포넌트로 검색해 같은 UI가 어디에서 어떻게 쓰이는지 비교해요.",
          alt: en
            ? "Six marketplace screens with sample listings beneath the gallery filters."
            : "서비스 목록 아래에 예시 판매글, 글쓰기, 사진 선택 등 중고거래 화면을 펼친 갤러리",
          sample: true,
        },
        {
          id: "e-atlas-apps",
          image: apps,
          title: en ? "App map" : "앱 서비스 지도",
          caption: en
            ? "Zoom out to see how screens connect within Marketplace, Community and other services."
            : "지도를 축소하면 중고거래, 커뮤니티 같은 서비스 안에서 화면들이 어떻게 연결되는지 한눈에 보여요.",
          alt: en
            ? "Small screen previews arranged by service and linked by their navigation paths."
            : "앱 화면을 서비스별로 모아 이동 경로를 연결한 지도 일부",
        },
        {
          id: "e-atlas-regions",
          image: regions,
          title: en ? "Across countries" : "국가별 앱 비교",
          caption: en
            ? "Compare the structure of the Korean, Japanese and Canadian apps on one canvas."
            : "한국, 일본, 캐나다 앱의 화면 구성을 한 캔버스에서 나란히 살펴봐요.",
          alt: en
            ? "Selected screens from the three countries appear as groups of tiles."
            : "한국, 일본, 캐나다의 일부 앱 화면을 작은 사각형으로 나타낸 지도",
        },
        {
          id: "e-atlas-sites",
          image: sites,
          title: en ? "Website map" : "웹사이트 지도",
          caption: en
            ? "Follow links across each site and switch between desktop and mobile, or light and dark mode."
            : "사이트 안의 링크를 따라가고 같은 페이지를 데스크톱과 모바일, 라이트·다크 모드로 바꿔 봐요.",
          alt: en
            ? "Connected pages on Karrot websites with viewport and color controls."
            : "당근 웹사이트별 화면과 연결선, 데스크톱과 모바일을 고르는 도구 모음",
        },
        {
          id: "e-screen-map",
          image: map,
          title: en ? "From sign-in to home" : "앱을 켜고 홈에 도착하기까지",
          caption: en
            ? "The map I showed at FEConf 2026 traces the paths from sign-in to neighborhood services."
            : "FEConf 2026에서 소개한 지도예요. 로그인에서 홈을 거쳐 동네 서비스로 이어지는 화면들을 연결했어요.",
          alt: en
            ? "A closer look at the paths from sign-in to Karrot’s home screen."
            : "로그인 화면에서 홈과 동네 서비스로 이어지는 경로를 확대한 앱 지도",
        },
        {
          id: "e-screen-large",
          image: large,
          title: en ? "Larger text" : "글자를 키운 화면",
          caption: en
            ? "Check how labels wrap and how much of a post fits when the system font size increases."
            : "기기에서 글자를 키웠을 때 메뉴가 어디서 줄을 바꾸고 게시글이 어디까지 보이는지 확인해요.",
          alt: en
            ? "The services menu and a neighborhood post with larger system text."
            : "글자를 키운 상태로 당근 앱의 서비스 목록과 동네 소식을 살펴보는 화면",
        },
        {
          id: "e-screen-dark",
          image: dark,
          title: en ? "Dark mode" : "다크 모드",
          caption: en
            ? "Revisit the same screens on a dark background to check icons, labels and buttons."
            : "앞에서 본 화면을 어두운 배경으로 바꿔 아이콘과 글자, 버튼이 잘 보이는지 살펴봐요.",
          alt: en
            ? "The same services menu and post on dark backgrounds."
            : "같은 서비스 목록과 동네 소식을 어두운 배경에서 나란히 비교하는 화면",
        },
      ],
    },
    admin: {
      name: "Karrot Form Admin",
      screens: [
        {
          id: "e-form-editor",
          image: editor,
          title: en ? "Branching questions" : "답변에 따라 갈라지는 설문",
          caption: en
            ? "Edit a question on the left and check both the branch it belongs to and the preview a respondent sees."
            : "왼쪽에서 문항을 고치면서 오른쪽에서 답변별 갈림길과 응답자가 보게 될 화면을 함께 확인해요.",
          alt: en
            ? "A sample meetup survey beside its branching map and mobile previews."
            : "동네 모임 설문 문항 옆에 분기 지도와 휴대폰 미리보기를 함께 띄운 편집기 예시",
          sample: true,
        },
        {
          id: "e-form-analysis",
          image: analysis,
          title: en ? "Response funnel" : "응답 분석",
          caption: en
            ? "Compare survey opens, starts, submission attempts and saved responses by day."
            : "설문을 열고 작성을 시작한 뒤 제출을 누르고 실제로 저장되기까지, 단계마다 얼마나 이어지는지 봐요.",
          alt: en
            ? "A four-stage funnel and daily response charts for a sample meetup survey."
            : "예시 설문의 작성 과정을 네 단계로 나눈 그래프와 일별 응답 추이",
          sample: true,
        },
        {
          id: "e-form-flow",
          image: "/portfolio/karrot-form-flow.png",
          title: en ? "Where people drop off" : "문항별 도달과 이탈",
          caption: en
            ? "Follow each branch to see where people moved on, skipped a section or stopped."
            : "설문 경로를 따라가며 어디까지 답했는지, 어느 질문에서 멈추거나 다른 섹션으로 넘어갔는지 확인해요.",
          alt: en
            ? "A sample flow diagram shows where respondents leave across three sections."
            : "예시 설문의 세 섹션을 지나는 응답자와 도중에 이탈한 응답자를 선으로 나타낸 그래프",
          sample: true,
        },
        {
          id: "e-form-notifications",
          image: "/portfolio/karrot-form-notifications.png",
          title: en ? "Slack notifications" : "Slack 알림",
          caption: en
            ? "Choose which answers trigger a message, then preview the questions and answers that teammates will receive."
            : "알림을 받을 조건을 정하고, 문항과 답변을 조합해 동료에게 도착할 메시지를 미리 봐요.",
          alt: en
            ? "A sample Slack message with a meetup rating and suggestions."
            : "모임 만족도와 건의 사항을 담은 Slack 알림의 예시를 편집하고 미리 보는 화면",
          sample: true,
        },
      ],
    },
  }) satisfies Record<string, { name: string; screens: Screen[] }>;
