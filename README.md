# junghyeonsu.com

[사진과 영상으로 글 쓰기](./WRITING.md)에서 초안을 만들고 사진 세 장, 영상과 사진을 섞은 줄, 자막과 전후 비교를 넣는 방법을 볼 수 있어요.

## 로컬에서 열기

Node.js 24로 레포에 포함된 Yarn을 실행해요.

```sh
node .yarn/releases/yarn-4.12.0.cjs install --immutable
node .yarn/releases/yarn-4.12.0.cjs dev
```

[홈](http://localhost:4321/)과 [프로젝트](http://localhost:4321/projects/)를 열어 보세요. 포트가 이미 사용 중이면 터미널에 표시된 주소를 쓰면 돼요. 글과 프로젝트를 올리기 전에는 `yarn lint`, `yarn tsc --noEmit`, `yarn build`를 실행해요.

## 프로필에 X와 Threads를 표시하려면

기본으로 두 링크는 숨겨요. `JUNE_SOCIALS=1 yarn dev`로 글 목록과 글 하단에서 확인할 수 있어요. 공개할 때만 빌드 환경에 `JUNE_SOCIALS=1`을 추가해요. 주소는 [Profile.astro](src/components/astro/Profile.astro)에서 관리해요.
