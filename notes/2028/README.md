# 2028년이 올까요?

[원고를 이어 쓰기](../../content/_drafts/will-2028-come/content.mdx)　[글의 흐름](./story.md)　[12월에 한 일](./work.md)　[작품과 제작기 50개](./references.md)

12월 초엔 “내년이 또 기대된다.”라고 썼어요. 한 달도 안 돼서 2027년을 잘 살아남을 수 있을지 묻게 됐고요. 나는 굳이 내가 쓸 영상 편집기를 만들었어요. 그럼 지금까지 나한테 도구를 만들어 달라고 했던 동료들은 내년에 어떻게 일할까요?

## 집에서 이어 쓰려면

이미 `writing/2028` 브랜치를 받아 뒀다면 그 폴더에서 `git pull --ff-only`로 최신 내용을 받아요. 처음이라면 기존 블로그 폴더에 남겨 둔 초안을 덮어쓰지 않도록 새 폴더에 받아요.

```sh
git clone --depth 1 --single-branch --branch writing/2028 https://github.com/junghyeonsu/junghyeonsu.dev.git blog-2028
cd blog-2028
open notes/2028/index.html
```

먼저 볼 아홉 편을 위에 모아 뒀어요. 능선에 올라서는 장면까지 본 뒤에 두 번째 작품의 수영장을 걸어 보세요. 영상이나 이미지가 열리지 않으면 [목록에서 원본 링크](./references.md)를 눌러 보세요. 일부 이미지는 인터넷에 연결해야 보여요.

[12월의 작업](./work.md)에서 프로젝트 이름을 누르면 그때 만든 화면과 달라진 점을 바로 읽을 수 있어요.

작품을 고르고 적은 메모는 지금 쓰는 브라우저에 남아요. 다른 컴퓨터에서도 읽으려면 **메모 저장**을 눌러 파일로 받아 두세요.

## 블로그에서 읽어 보려면

Node.js 24가 설치된 상태에서 같은 폴더에서 실행해요.

```sh
node .yarn/releases/yarn-4.12.0.cjs install --immutable
node .yarn/releases/yarn-4.12.0.cjs dev
```

[내 컴퓨터에서 원고 열기](http://localhost:4321/posts/will-2028-come/)

[원고](../../content/_drafts/will-2028-come/content.mdx)를 저장하면 화면에 반영돼요. [표지](../../content/_drafts/will-2028-come/cover.webp)와 영상, 자막도 원고와 같은 폴더에 있어요. 블로그를 배포할 때는 초안 폴더가 빠져요.

**이 브랜치는 GitHub에서 누구나 볼 수 있어요.** 사내 자료와 개인 메모는 레포 밖에 두세요. 집에서 고친 원고만 올릴 때는 아래처럼 파일 하나를 지정해요.

```sh
git commit --only -m "2028년이 올까요? 원고를 다듬어요" -- content/_drafts/will-2028-come/content.mdx
git push origin writing/2028
```
