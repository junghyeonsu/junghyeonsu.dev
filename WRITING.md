# 사진과 영상으로 글 쓰기

원고 옆에 사진과 영상을 두고 필요한 예시만 복사해 쓰세요. 아래 블록은 한글 글과 영어 글에 모두 쓸 수 있어요. 컴포넌트를 따로 불러올 필요는 없어요.

## 초안으로 시작하기

`content/_drafts/my-post/content.mdx`를 만들고 파일 맨 위에 아래 내용을 넣어요. 폴더 이름과 `slug`는 글에 맞게 바꿔 주세요. 글 주소는 `/posts/my-post`예요.

```mdx
---
slug: my-post
title: 이번 주에 만든 것
description: 이번 주에 만든 화면 중에 다시 써 보고 싶은 걸 골랐어요.
tags: ["thought"]
createdAt: 2026/12/27
---
```

`yarn dev`로 보면 초안도 목록과 검색에 보여요. 초안 미리보기에서는 방문 통계와 댓글을 끄고 검색 엔진에 색인을 요청하지 않아요. 개발 서버를 외부에 공유하면 다른 사람도 초안을 볼 수 있으니 로컬에서만 열어요.

일반 `yarn build`에서는 초안 폴더 전체를 제외해요. 초안은 Git에도 올라가지 않으니 따로 백업해 두세요. 아직 공개하지 않은 파일은 `public`에 넣지 마세요.

글과 자료를 빌드에 넣으려면 폴더 전체를 `content/thought/my-post`처럼 원래 쓰는 주제 폴더로 옮겨요. 영어판은 같은 `slug`로 별도 MDX를 만들고 상단에 `locale: en`을 넣으면 두 글이 서로 연결돼요. 같은 언어 안에서는 글마다 다른 `slug`를 써요.

## 사진 세 장을 한 줄에 놓기

글 맨 위의 두 번째 `---` 아래에 파일을 불러오는 `import` 문을 모아요. 파일 이름과 대체 텍스트를 바꾸고 `MediaRow`를 보여 주고 싶은 문단 사이에 넣으세요. 앞뒤에 빈 줄을 하나씩 둬요.

```mdx
import a from "./one.webp";
import b from "./two.webp";
import c from "./three.webp";

<MediaRow
  ratio="4:3"
  items={[
    { src: a, alt: "책상에 붙여 놓은 포스트잇", caption: "메모" },
    { src: b, alt: "대사를 적은 노트", caption: "대본" },
    { src: c, alt: "마이크 옆에 노트를 펼친 모습", caption: "녹음" },
  ]}
  caption="처음 대사를 적고 나서 녹음할 때까지의 모습이에요."
/>
```

한 줄에 한 개에서 세 개까지 들어가요. 모바일에서는 옆으로 밀거나 아래의 화살표로 이동해요. 이동 버튼 없이 한 장씩 아래에 붙이려면 `mobile="stack"`을 추가하세요.

| 바꾸고 싶은 것 | 쓸 수 있는 값 |
| --- | --- |
| 사진과 영상의 비율 | `ratio="1:1"`, `"4:3"`, `"3:4"`, `"16:9"`, `"9:16"`, `"auto"` |
| 비율이 맞지 않을 때 | `fit="contain"`은 전체를 보여 줘요. `fit="cover"`는 가장자리를 잘라서 채워요. |
| 본문과 같은 너비 | `wide={false}`를 쓰면 돼요. 기본은 화면이 넓을 때 양옆으로 더 넓게 펼쳐져요. |
| 모바일에서 읽는 순서 | `mobile="swipe"`는 옆으로 넘겨요. `mobile="stack"`은 아래로 이어져요. |

사진은 누르면 크게 보여요. 방향키나 손가락으로 다른 사진을 볼 수 있고, 원본 크기로 확대한 다음에는 화면을 움직일 수 있어요. 기존에 쓰던 `![그림 설명](./image.webp)`도 지원해요.

## 두 영상 사이에 사진 넣기

`items`에 쓴 순서대로 보여요. 영상과 자막 파일에는 경로 끝에 `?url`을 붙여요. `poster`는 재생 전에 보이는 사진이에요. 영상과 같은 비율로 준비해 주세요.

```mdx
import slow from "./slow.mp4?url";
import fast from "./fast.mp4?url";
import slowCover from "./slow.webp";
import fastCover from "./fast.webp";
import memo from "./bookmark.webp";

<MediaRow
  ratio="16:9"
  items={[
    { video: slow, poster: slowCover, loop: true, alt: "0.5초에 걸쳐 열리는 메뉴", caption: "500ms" },
    { src: memo, alt: "메뉴가 왜 느리게 느껴졌는지 적은 메모" },
    { video: fast, poster: fastCover, loop: true, alt: "0.18초 만에 열리는 메뉴", caption: "180ms" },
  ]}
/>
```

`loop: true`는 움직임만 보여 주고 싶은 짧은 영상에 써요. 화면에 보이면 음소거로 반복 재생하고 화면을 벗어나면 멈춰요. 독자가 직접 멈추면 다시 나타나도 재생하지 않아요. 기기의 동작 줄이기 설정과 브라우저가 알려 주는 데이터 절약 설정도 따라요.

## 자막이 있는 영상 한 편 넣기

```mdx
import clip from "./film.mp4?url";
import poster from "./cover.webp";
import captions from "./film.ko.vtt?url";

<Clip
  src={clip}
  poster={poster}
  captions={captions}
  lang="ko"
  alt="메모로 대본을 만들고 첫 문장을 녹음하는 모습"
  caption="소리 내서 읽어 본 첫 문장이에요."
/>
```

독자가 직접 재생해요. `captions`에는 WebVTT 형식의 자막을 연결해요. 언어는 글에 맞춰져 있고 한국어와 영어가 다를 때는 `lang="ko"`나 `lang="en"`으로 지정할 수 있어요.

## 두 사진을 겹쳐 비교하기

화면을 같은 크기와 위치로 캡처하면 차이가 잘 보여요. `start`는 처음 보이는 경계선의 위치예요. 0에서 100까지 쓸 수 있고 기본은 50이에요.

```mdx
import first from "./closed.webp";
import second from "./opened.webp";

<Compare
  before={{ src: first, alt: "카드 위에 공유 버튼만 있는 모습", caption: "누르기 전" }}
  after={{ src: second, alt: "공유 버튼 아래에 메뉴가 열린 모습", caption: "누른 뒤" }}
  start={65}
  caption="공유 버튼을 눌렀을 때의 변화예요."
/>
```

## 한 문장에 시선 모으기

```mdx
<PullQuote source="정현수, 「취향과 낙관」">
  내년이 또 기대된다.
</PullQuote>
```

출처를 표시할 필요가 없으면 `source`를 빼세요. 글 목록에는 표지를 쓰고 본문에서는 숨기려면 글 상단의 `thumbnail: ./cover.webp` 아래에 `showCover: false`를 적어요.

## 올리기 전에 보기

- 사진과 영상마다 `alt`에 화면을 볼 수 없는 독자에게 필요한 내용을 적어요. `caption`에는 독자 모두에게 보일 문장을 써요.
- 모바일에서 화면을 자르지 않았는지, 소리를 꺼도 뜻이 통하는지 확인해요.
- 공개해도 되는 사진과 영상만 원고에 넣어요. 화면 구석의 알림과 주소, 포스터, 자막, 촬영 위치도 같이 확인해요.

## 프로젝트 소개 추가하기

1. `src/data/projects.ts`에 프로젝트 이름과 한국어·영어 소개를 적어요. 목록과 ‘다음 프로젝트’ 링크가 이 순서를 따라가요. `scope`가 `personal`인 프로젝트는 홈에도 보여요.
2. `src/components/projects/ProjectBrand.astro`에 로고를 넣고, `src/components/projects/ProjectIndex.astro`에서 대표 화면을 정해요. 홈에 쓸 아이콘은 `public/projects/프로젝트이름/mark.svg`에 둬요.
3. `src/layouts/ProjectLayout.astro`로 소개 페이지를 만들어요. 페이지 제목과 설명, 공유 이미지, 목차를 넣으면 언어 전환과 프로젝트 이동 링크가 함께 생겨요.
4. `src/pages/projects/`와 `src/pages/en/projects/`에 같은 이름으로 한국어와 영어 페이지를 만들어요. 두 페이지에서 같은 컴포넌트를 불러오고 `lang`만 바꿔요.

### Spark 화면 바꾸기

- 프로젝트 목록에서만 8초짜리 무음 영상을 재생해요. `public/projects/spark/`에 `edit.mp4`(1458×900), `edit-mobile.mp4`(864×640), 첫 프레임인 `edit.webp`를 함께 넣어요. 길이를 바꾸면 `SparkPiece.astro`에서 재생 막대의 `max`도 고쳐요.
- 소개 페이지는 한 브랜드의 영상과 주간 쇼츠로 시작해요. `src/data/spark.ts`의 `reading.lines`에 `review.notes[].line`과 일치하는 대사가 있어야 자료, 녹음, 주석에서 같은 대목을 열 수 있어요. 자료 메모는 `SparkSources.astro`, 발행 예시는 `SparkPublish.astro`에서 함께 확인하세요.
- 주간 쇼츠에서는 `shot-0.webp`부터 `shot-2.webp`까지 세로 사진 세 장을 5초씩 보여 줘요. 장면 이름은 `src/data/spark.ts`, 기본 길이는 `SparkWeek.astro`에서 바꿔요. 순서를 바꾸면 각 장면의 길이도 따라가요.
- 각 예시에서 열어 볼 수 있는 앱 화면은 `src/data/spark-screens.ts`에서 관리해요. `file`에는 `public/projects/spark/` 아래의 경로를, `ko`와 `en`에는 화면 이름과 사진 설명을 차례로 적어요.
- 제목과 썸네일을 비교할 때는 같은 영상의 후보 두 개를 골라요. 새 파일을 `public/projects/spark/stills/`에 넣고 다른 장면에서도 쓰는 사진은 덮어쓰지 않아요.
- `src/data/spark-comparison.ts`에서 각 후보의 이름(`label`), 사진 설명(`alt`), 영상 제목(`title`)과 예시 설명(`exampleCaption`)을 한국어와 영어로 적어요. `thumbnailOptions`의 첫 번째 후보가 작업실, 유튜브 목록, 발행 준비 화면에 처음 보여요. 발행 예시는 페이지 안에서만 바뀌어요.
- 편집 화면을 교체하면 `src/data/spark-frames.ts`의 좌표와 각 장면의 대사, 주석도 확인해요. 계정, 비공개 원고, 파일 경로가 노출되지 않도록 공개용 사본만 올려요.

### 영상과 사진

xref와 SEED는 `ProjectFilm.astro`를 써요. 가로 영상과 세로 영상의 길이를 맞추고 같은 폴더에 `이름.mp4`와 `이름-mobile.mp4`로 저장해요. 사용자가 재생을 눌렀을 때 화면 방향에 맞는 영상 하나만 불러와요. `seconds`에는 영상 길이를 초 단위로, `description`에는 영상에 어떤 장면이 나오는지 적어요.

SEED 영상과 사진은 [공식 웹사이트](https://seed-design.io/)와 [리브랜딩을 소개한 글](https://seed-design.io/updates/why-design-system-needs-branding)에 실린 자료예요. [공식 레포](https://github.com/daangn/seed-design)에서 [라이선스](./public/projects/seed/LICENSE.txt)와 [브랜드 사용 안내](./public/projects/seed/NOTICE.txt)를 확인할 수 있어요. 버튼 예시는 `@seed-design/css`의 Action Button 스타일을 써요.
