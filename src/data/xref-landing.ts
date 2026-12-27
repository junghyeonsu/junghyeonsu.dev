import type { Tone } from "./projects";

export const folderColors = {
  oxblood: { ko: "자주색", en: "Burgundy" },
  orange: { ko: "주황색", en: "Orange" },
  butter: { ko: "노란색", en: "Yellow" },
  green: { ko: "초록색", en: "Green" },
  blue: { ko: "파란색", en: "Blue" },
  purple: { ko: "보라색", en: "Purple" },
  pink: { ko: "분홍색", en: "Pink" },
  graphite: { ko: "짙은 회색", en: "Dark gray" },
} satisfies Record<Tone, Record<"ko" | "en", string>>;

export interface Collection {
  name: string;
  tone: Tone;
  covers: string[];
  about: string;
  aboutKo: string;
}

/** What xref shows first, in its order. */
export const shelf: Collection[] = [
  {
    name: "Design references",
    tone: "oxblood",
    aboutKo: "글자 크기와 여백이 마음에 든 화면을 모아요.",
    covers: ["bencho", "designeer", "tuffui"],
    about: "Layouts I like for their type and spacing.",
  },
  {
    name: "Design systems",
    tone: "butter",
    aboutKo: "버튼 하나도 시스템마다 어떻게 다른지 봐요.",
    covers: ["material", "atlassian", "spectrum"],
    about: "How design systems handle the same component.",
  },
  {
    name: "Design skills",
    tone: "green",
    aboutKo: "AI와 화면을 다듬을 때 쓰는 스킬이에요.",
    covers: ["emil-skill", "jakub"],
    about: "Skills I use to refine an interface with my agent.",
  },
  {
    name: "Design tools",
    tone: "purple",
    aboutKo: "한 캔버스에서 같이 작업할 툴을 찾아요.",
    covers: ["paper", "elyx", "wonder"],
    about: "Tools for working together on one canvas.",
  },
  {
    name: "Design tools, in code",
    tone: "blue",
    aboutKo: "캔버스가 어떻게 움직이는지 코드로 봐요.",
    covers: ["excalidraw", "tldraw", "anti-slop"],
    about: "Source code for editors and canvases.",
  },
  {
    name: "AI chat interfaces",
    tone: "oxblood",
    aboutKo: "AI가 작업하는 동안 대화창엔 뭘 보여 줄까요?",
    covers: ["arc-chat"],
    about: "What to show in chat while an agent works.",
  },
  {
    name: "Posts",
    tone: "pink",
    aboutKo: "직접 해 보고 싶어서 저장한 글이에요.",
    covers: [],
    about: "Ideas I’ve bookmarked to try for myself.",
  },
  {
    name: "Frontend tools",
    tone: "graphite",
    aboutKo: "웹을 만들 때 자주 꺼내 쓰는 도구예요.",
    covers: ["editorcn"],
    about: "Tools I reach for when building for the web.",
  },
];

/** The front covers of "Posts" are words, not pictures. The last one lies in front. */
export const posts = [
  "Emil Kowalski, on working without touching the code",
  "Emil Kowalski, on naming motion",
  "Emil Kowalski, on the Linear intro animation",
];

/** The twelve collections an agent reads the descriptions of, and which of them it went on to open. */
export const listed: { name: string; tone: Tone; opened?: boolean }[] = [
  { name: "Design references", tone: "oxblood" },
  { name: "Inspiration", tone: "oxblood", opened: true },
  { name: "UI kits", tone: "oxblood", opened: true },
  { name: "Catalogs", tone: "oxblood" },
  { name: "Design systems", tone: "butter" },
  { name: "Design skills", tone: "green", opened: true },
  { name: "Design tools", tone: "purple" },
  { name: "Design tools, in code", tone: "blue" },
  { name: "AI chat interfaces", tone: "oxblood" },
  { name: "Posts", tone: "pink" },
  { name: "Frontend tools", tone: "graphite" },
  { name: "Less AI slop", tone: "orange" },
];

interface Pick {
  title: string;
  why: string;
  cover?: string;
  /** Words of a post, shown when it has no picture. */
  quote?: string;
}

export interface Copy {
  description: string;
  hero: {
    title: string;
    open: string;
    library: string;
    ask: string;
    connect: string;
    explore: string;
  };
  wall: {
    why: string;
    result: string;
    note: string;
    refs: { cover: string; title: string; why: string }[];
  };
  ask: {
    title: string;
    question: string;
    send: string;
    trace: string;
    picks: Pick[];
    note: string;
  };
  save: { title: string; said: string; about: string; memo: string; note: string };
  decided: {
    instant: {
      title: string;
      about: string;
      press: string;
      ours: string;
      other: string;
      field: string;
    };
    color: { title: string; about: string; pick: string };
    open: {
      title: string;
      about: string;
      toggle: string;
      home: string;
      site: string;
      leaving: string;
      coming: string;
    };
  };
  connect: {
    title: string;
    lead: string;
    ways: { title: string; about: string }[];
    note: string;
  };
  door: {
    collections: string;
    references: string;
    search: string;
    all: string;
    preview: string;
    empty: string;
    reset: string;
  };
}

/** What the agent wrote down when it was told to save the page. */
export const memo =
  "Rauno Freiberg’s interaction experiments and essays, such as Invisible Details of Interaction Design. Open when a gesture, transition or small control needs to feel right.";

export const copy: { ko: Copy; en: Copy } = {
  ko: {
    description:
      "xref는 레퍼런스와 메모를 함께 저장하는 보관함이에요. 사이트 이름을 잊어도 메모로 찾을 수 있어요.",
    hero: {
      title: "취향을 저장해요.",
      open: "보관함 둘러보기",
      library: "보관함",
      ask: "AI에게 물어보기",
      connect: "공개 사이트",
      explore: "메모로 검색하기",
    },
    wall: {
      why: "사이트 이름이 기억나지 않을 땐 메모에 적은 단어로 찾아요.",
      result: "메모에 적어 둔 ‘120fps’로 검색하면 Paper가 나와요.",
      note: "제가 디자인 도구를 모으면서 남긴 메모예요.",
      refs: [
        {
          cover: "wonder",
          title: "Wonder",
          why: "AI와 한 캔버스에서 디자인도 하고 코드도 짤 수 있어요.",
        },
        {
          cover: "elyx",
          title: "Elyx",
          why: "Sketch 창업자가 만드는 도구라서 Sketch와 비교해 보고 싶어요.",
        },
        {
          cover: "paper",
          title: "Paper",
          why: "캔버스에서 120fps가 목표래요. 화면을 한껏 확대하고 움직여 보고 싶어요.",
        },
        {
          cover: "doop",
          title: "Doop",
          why: "AI와 동시에 작업하면 누가 어디를 고치는지 어떻게 보여 줄까요?",
        },
        {
          cover: "polymet",
          title: "Polymet",
          why: "AI가 만든 화면을 직접 수정하는 과정이 궁금해요.",
        },
        {
          cover: "magicpath",
          title: "MagicPath",
          why: "간격처럼 말로 설명하기 애매한 건 캔버스에서 바로 고칠 수 있어요.",
        },
        {
          cover: "onlook",
          title: "Onlook",
          why: "화면에서 버튼을 살짝 옮기면 코드가 어떻게 바뀌는지 보고 싶어요.",
        },
      ],
    },
    ask: {
      title: "내 AI로 레퍼런스 찾기",
      question:
        "온보딩 첫 화면에 넣을 애니메이션을 만들고 있어요. 제 보관함에서 참고할 만한 예시 두 개만 골라 주세요.",
      send: "답변 다시 보기",
      trace: "Claude Code가 컬렉션 12개의 설명을 읽고 그중 3개에서 레퍼런스를 찾았어요.",
      picks: [
        {
          cover: "60fps",
          title: "60fps",
          why: "실제 앱의 온보딩을 한 프레임씩 볼 수 있어요. 제목과 버튼 중 뭐가 먼저 뜨는지 비교해 보세요.",
        },
        {
          cover: "emil-skill",
          title: "Emil Kowalski의 애니메이션 스킬",
          why: "첫 화면에서 어떤 요소를 움직일지 정할 때 읽어 보세요. 애니메이션을 빼는 게 나은 경우도 다뤄요.",
        },
      ],
      note: "2026년 12월 23일에 Claude Code가 21초 만에 보낸 답을 줄였어요. 두 사이트를 직접 열어 보진 않았고, 제가 남긴 메모를 보고 골랐어요.",
    },
    save: {
      title: "링크 저장",
      said: "rauno.me/craft 넣어 줘",
      about:
        "내 AI가 보관함을 편집할 수 있게 허용하면 링크만 보내도 돼요. AI가 알맞은 컬렉션을 골라 메모와 함께 저장해요.",
      memo: "AI가 남긴 메모",
      note: "메모는 직접 고칠 수 있고, AI가 저장한 내용은 한 번에 되돌릴 수 있어요.",
    },
    decided: {
      instant: {
        title: "검색 단축키",
        about:
          "검색창은 ⌘K를 누르는 순간 열리게 했어요. 키를 눌러 보면 0.2초가 걸릴 때와 비교할 수 있어요.",
        press: "검색창 열고 닫기",
        ours: "xref",
        other: "0.2초 애니메이션",
        field: "검색",
      },
      color: {
        title: "컬렉션 색상",
        about: "폴더 색만 보고도 컬렉션을 찾을 수 있게 버튼과 메뉴에는 색을 거의 쓰지 않았어요.",
        pick: "폴더 색 고르기",
      },
      open: {
        title: "공개 범위",
        about:
          "공개한 컬렉션의 사본만 사이트에 올라가요. 공개를 끄면 사이트에서 사라지고 원본은 내 컴퓨터에 남아요.",
        toggle: "사이트에 공개",
        home: "내 컴퓨터",
        site: "공개 사이트",
        leaving: "내리기 {seconds}초",
        coming: "공개 {seconds}초",
      },
    },
    connect: {
      title: "공개 사이트",
      lead: "주소를 알려 주면 누구나 가입 없이 레퍼런스와 메모를 볼 수 있어요. 방문자가 가져간 사본을 고쳐도 내 보관함은 그대로예요.",
      ways: [
        {
          title: "MCP로 연결하기",
          about:
            "평소 쓰는 AI에 사이트의 /mcp 주소를 연결하면 공개된 레퍼런스를 대화 중에 찾아줘요.",
        },
        {
          title: "스킬 설치하기",
          about:
            "어떤 작업을 할 때 이 사이트를 참고하면 좋은지 AI에 알려 줘요. MCP를 연결하지 않아도 돼요.",
        },
        {
          title: "사본 가져가기",
          about:
            "library.json을 내려받아 내 xref에 가져오거나, 텍스트 파일에서 필요한 부분만 복사해 대화창에 붙여 넣어요.",
        },
      ],
      note: "어떤 앱이 하루에 레퍼런스를 몇 번 읽었는지는 사이트 주인만 볼 수 있어요. 누가 무엇을 물었는지는 기록하지 않아요.",
    },
    door: {
      collections: "컬렉션",
      references: "레퍼런스",
      search: "이름이나 메모 검색",
      all: "전체 컬렉션",
      preview: "보관함 예시. ‘120fps’를 검색해 보세요.",
      empty: "검색 결과가 없어요.",
      reset: "모든 컬렉션 보기",
    },
  },
  en: {
    description: "A personal library for the sites you love and the notes you keep about them.",
    hero: {
      title: "Save what you like.",
      open: "Open the library",
      library: "Library",
      ask: "Ask your agent",
      connect: "Public site",
      explore: "Search your notes",
    },
    wall: {
      why: "If you forget a site’s name, try a word from your notes.",
      result: "A search for “120fps” turns up Paper.",
      note: "I leave a note about what I’d like to try with each reference.",
      refs: [
        {
          cover: "wonder",
          title: "Wonder",
          why: "My agent and I can design and write code on the same canvas.",
        },
        {
          cover: "elyx",
          title: "Elyx",
          why: "A new tool from a cofounder of Sketch. I’d like to compare the two.",
        },
        {
          cover: "paper",
          title: "Paper",
          why: "They’re aiming for 120fps on the canvas. I’d try panning while zoomed way in.",
        },
        {
          cover: "doop",
          title: "Doop",
          why: "With people and agents on one canvas, how do you tell who’s editing what?",
        },
        {
          cover: "polymet",
          title: "Polymet",
          why: "I want to see how revisions work after the agent draws the first screen.",
        },
        {
          cover: "magicpath",
          title: "MagicPath",
          why: "If a change is hard to describe, I can make it right on the canvas.",
        },
        {
          cover: "onlook",
          title: "Onlook",
          why: "Move a button on screen and check what changed in the code.",
        },
      ],
    },
    ask: {
      title: "Ask your agent for references",
      question:
        "I’m animating the first screen of an onboarding flow. Which two references in my library should I look at first?",
      send: "Replay the answer",
      trace:
        "I had 12 collections at the time. Claude Code read their descriptions and opened three.",
      picks: [
        {
          quote: "4px blur, Y transform, and a subtle stagger",
          title: "Emil Kowalski, on the Linear intro animation",
          why: "Emil shows how he timed an opening animation. Try a 4px blur and a little vertical movement, with each element appearing just after the last.",
        },
        {
          cover: "60fps",
          title: "60fps",
          why: "Your note mentions onboarding. Watch recordings of real apps frame by frame to see whether the title or the button appears first.",
        },
      ],
      note: "I’ve shortened the answer Claude Code gave me on December 23, 2026. It took 17 seconds to look through the collections, search my notes, and respond.",
    },
    save: {
      title: "Save a link",
      said: "Save rauno.me/craft",
      about:
        "Once you give your agent permission to edit your library, send it a link. It picks a collection and writes a note.",
      memo: "My agent’s note",
      note: "I can edit the note or undo the save in one click.",
    },
    decided: {
      instant: {
        title: "Keyboard search",
        about:
          "Search opens instantly with ⌘K. Try the shortcut here to compare it with a 0.2-second animation.",
        press: "Open and close search",
        ours: "xref",
        other: "0.2s animation",
        field: "Search",
      },
      color: {
        title: "Folder colors",
        about:
          "Pick a color for each collection. Buttons and menus stay neutral so the folders stand out.",
        pick: "Pick a folder color",
      },
      open: {
        title: "Sharing controls",
        about:
          "Choose which collections to share. When you stop sharing one, the copy disappears from the site and the original stays on your computer.",
        toggle: "Share on my site",
        home: "My computer",
        site: "Public site",
        leaving: "Unshare · {seconds}s",
        coming: "Share · {seconds}s",
      },
    },
    connect: {
      title: "A public site",
      lead: "Anyone with the link can browse your references and notes without an account. Visitors can edit their own copies without changing yours.",
      ways: [
        {
          title: "Connect via MCP",
          about:
            "Connect your agent to the site’s /mcp endpoint to search public references as you work.",
        },
        {
          title: "Install a skill",
          about:
            "A skill is a file that tells your agent when to check the site for references. It works without an MCP connection.",
        },
        {
          title: "Keep a copy",
          about:
            "Import library.json into your own xref library, or copy a few notes from the text version into a chat.",
        },
      ],
      note: "Only the site owner can see how often agents read each reference, broken down by day and app. The site doesn’t record who asked or what they asked.",
    },
    door: {
      collections: "Collections",
      references: "References",
      search: "Names or notes",
      all: "All collections",
      preview: "Try searching for “120fps” in this sample library.",
      empty: "No results found.",
      reset: "Show all collections",
    },
  },
};
