import { type Copy, posts, shelf } from "./xref-landing";

// Notes for the self-contained demo. Only use the covers already on the blog.
interface Note {
  title: string;
  ko: string;
  en: string;
}
const notes: Record<string, Note> = {
  bencho: {
    title: "bencho.dev",
    ko: "작은 그래프를 크기가 같은 카드에 하나씩 넣었어요. 숫자를 나란히 비교하기 좋네요.",
    en: "One small chart per card. Keeping the cards the same size makes the numbers easy to compare.",
  },
  designeer: {
    title: "designeer.xyz",
    ko: "점만 찍었는데 구처럼 보여요. 가까운 곳과 먼 곳의 점 간격이 달라요.",
    en: "The spacing between the dots gives a flat image depth.",
  },
  tuffui: {
    title: "Tuff UI",
    ko: "대화 중간에 AI가 작업 승인을 요청해요. 승인하고 난 뒤엔 뭘 보여 주는지 궁금해요.",
    en: "What happens to an approval prompt in the chat after I’ve approved the task?",
  },
  material: {
    title: "Material Design",
    ko: "버튼을 누르고 있는 동안 모양과 색이 어떻게 바뀌는지 봐요.",
    en: "Check the button’s shape and color while it’s pressed.",
  },
  atlassian: {
    title: "Atlassian Design",
    ko: "정보가 빽빽한 화면에서도 한 줄씩 읽히는 건 줄 사이 여백 덕분일까요?",
    en: "I’d check the spacing between rows in a dense workspace.",
  },
  spectrum: {
    title: "Spectrum",
    ko: "툴바에서 글자와 아이콘의 높이를 맞출 때 참고하기 좋아요.",
    en: "For lining up icons with the text beside them in a toolbar.",
  },
  "emil-skill": {
    title: "Emil Kowalski",
    ko: "매번 여는 검색창에 굳이 애니메이션을 넣어야 할까요?",
    en: "Does a search box I open all day need an animation?",
  },
  jakub: {
    title: "Jakub · UI skills",
    ko: "글자 간격과 모서리, 그림자를 마지막으로 한 번 더 살필 때 써요.",
    en: "A final check on letter spacing, corners, and shadows.",
  },
  excalidraw: {
    title: "Excalidraw",
    ko: "선을 그린 뒤 다시 클릭해서 옮길 때 어떤 코드가 실행되는지 따라가 봐요.",
    en: "Follow the code that runs when I select a line I just drew and drag it.",
  },
  tldraw: {
    title: "tldraw",
    ko: "캔버스를 확대해도 커서가 가리키는 점은 그대로예요. 좌표를 어떻게 계산할까요?",
    en: "How does the editor keep the same point under the cursor as I zoom in?",
  },
  "anti-slop": {
    title: "anti-slop",
    ko: "리뷰 때마다 같은 얘기를 하고 있다면 린트 규칙으로 옮길 수 있지 않을까요?",
    en: "Could a lint rule catch something I keep pointing out in reviews?",
  },
  "arc-chat": {
    title: "Arc",
    ko: "AI가 도구를 쓰는 동안 대화창에서 작업 과정을 어떻게 보여 주는지 봐요.",
    en: "How to show what an agent is doing without interrupting the conversation.",
  },
  editorcn: {
    title: "editorcn",
    ko: "서식 메뉴는 글자를 선택했을 때만 보이면 좋겠어요.",
    en: "I only want to see formatting options when I’ve selected text.",
  },
};
const writing = [
  {
    ko: "코드를 직접 수정하지 않을 때 디자인을 어떻게 전달할까요?",
    en: "How do you communicate a design without touching the code?",
  },
  {
    ko: "애니메이션에 이름을 붙여 두면 매번 동작을 설명할 필요가 없겠어요.",
    en: "Give the animation a name and the team can talk about it without describing every move.",
  },
  {
    ko: "Linear 첫 화면에서 요소들이 조금씩 늦게 나타나요. 그 간격을 눈여겨봤어요.",
    en: "Notice the slight delay between elements in Linear’s opening animation.",
  },
];

export function previewCollections(lang: "ko" | "en", wall: Copy["wall"]) {
  // Keep the counts here tied to the items visitors can actually browse.
  return shelf.map(({ name, tone, covers, about, aboutKo }) => {
    const refs =
      name === "Design tools"
        ? wall.refs
        : name === "Posts"
          ? posts.map((title, i) => ({ title, why: writing[i][lang], cover: "" }))
          : covers.map((cover) => {
              const note = notes[cover];
              return { cover, title: note.title, why: note[lang] };
            });
    return {
      name,
      tone,
      count: refs.length,
      about: lang === "ko" ? aboutKo : about,
      covers: covers.slice(-3),
      refs,
    };
  });
}
