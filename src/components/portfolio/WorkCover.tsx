import type { ReactNode } from "react";
import type { work } from "@/data/portfolio";

type Cover = (typeof work)[keyof typeof work]["cover"];

const photos: Partial<Record<Cover, string>> = {
  keyboard: "/projects/seed/keyboard.webp",
  site: "/projects/seed/homepage.webp",
  assets: "/portfolio/asset-town-figma-plugin.webp",
  brand: "/portfolio/daangn-rebranding-landing-page.webp",
};

// The other covers are illustrations, independent of project names and screenshots.
const drawings: Partial<Record<Cover, ReactNode>> = {
  compare: (
    <>
      <rect x="12" y="10" width="48" height="34" rx="6" fill="#fafffe" />
      <path d="M36 10h18a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H36Z" fill="#a5e9be" />
      <rect x="19" y="18" width="34" height="5" rx="2.5" fill="#11765a" />
      <path
        d="M21 29h30m-30 6h22"
        stroke="#11765a"
        strokeOpacity=".4"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M36 5v44" stroke="#034635" strokeWidth="2" />
      <circle cx="36" cy="27" r="6" fill="#034635" stroke="white" strokeWidth="2" />
    </>
  ),
  paper: (
    <g transform="rotate(-9 36 27)">
      <rect x="14" y="14" width="44" height="30" rx="5" fill="#592117" fillOpacity=".15" />
      <rect x="14" y="12" width="44" height="30" rx="5" fill="#fffdfb" />
      <circle cx="27" cy="24" r="4.2" fill="#ed6e4b" />
      <path d="M19.5 34a7.8 5.2 0 0 1 15 0Z" fill="#ed6e4b" />
      <path d="M39 23h12m-12 6h8" stroke="#703837" strokeLinecap="round" strokeWidth="2.8" />
    </g>
  ),
  game: (
    <g transform="rotate(-10 36 27)">
      <path
        d="M13 34c2-14 5-20 13-20h20c8 0 11 6 13 20 1 9-6 11-12 4l-4-5H29l-4 5c-6 7-13 5-12-4Z"
        fill="#fffff2"
      />
      <path d="M21 24h10m-5-5v10" stroke="#222739" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="43" cy="26" r="2.8" fill="#705ee6" />
      <circle cx="49" cy="21" r="2.8" fill="#ed6040" />
    </g>
  ),
  transfer: (
    <path
      d="M21 21h30l-7-7M51 33H21l7 7"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  branches: (
    <g stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v24m0-12h9c10 0 5-12 15-12h6M36 24c-1 10 1 15 12 15" />
      <circle cx="21" cy="15" r="4.5" fill="#6a90ff" />
      <circle cx="21" cy="39" r="4.5" fill="#84aaff" />
      <circle cx="51" cy="15" r="4.5" fill="#b2d3ff" />
      <circle cx="51" cy="39" r="4.5" fill="#b2d3ff" />
    </g>
  ),
  flow: (
    <>
      <path
        d="M13 11C25 11 29 16 36 16S51 20 59 20V34C49 34 47 37 36 37S25 43 13 43Z"
        fill="#fff2de"
      />
      <path
        d="M13 11v32m23-27v21m23-17v14"
        stroke="#b43119"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  ),
  screens: (
    <g stroke="#475889" strokeWidth="2.3" strokeLinejoin="round">
      <path d="M20 27h30" />
      {[9, 27, 45].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 9 : 14})`}>
          <rect width="17" height="30" rx="4" fill={i === 1 ? "#fff" : "#e5ebff"} />
          <path d="M4 7h9M4 11h6" strokeWidth="1.7" />
          <circle cx="8.5" cy="23" r="2" fill="#7796fc" stroke="none" />
        </g>
      ))}
    </g>
  ),
  pen: (
    <g transform="rotate(36 36 27)" stroke="#113d35" strokeWidth="2.2" strokeLinejoin="round">
      <path d="m36 8 13 20-6 10H29l-6-10Z" fill="#fefff8" />
      <path d="M36 8v17" />
      <circle cx="36" cy="26" r="3" fill="#86cfb4" />
      <rect x="26" y="36" width="20" height="8" rx="3" fill="#2c765c" />
    </g>
  ),
  chart: (
    <g strokeWidth="9" transform="rotate(-90 36 27)">
      <circle cx="36" cy="27" r="15" stroke="#d6d5ce" />
      <circle cx="36" cy="27" r="15" stroke="#ed6522" strokeDasharray="42 55" />
      <circle
        cx="36"
        cy="27"
        r="15"
        stroke="#ffbd48"
        strokeDasharray="21 78"
        strokeDashoffset="-45"
      />
    </g>
  ),
  bubble: (
    <>
      <path
        d="M21 11h30a8 8 0 0 1 8 8v11a8 8 0 0 1-8 8H33L21 45v-7a8 8 0 0 1-8-8V19a8 8 0 0 1 8-8Z"
        fill="#fff"
      />
      <path d="M25 22h22m-22 6h14" stroke="#604194" strokeWidth="3.2" strokeLinecap="round" />
    </>
  ),
};

export default function WorkCover({ art }: { art: Cover }) {
  const photo = photos[art];
  const drawing = drawings[art];
  return (
    <span className="work-cover" data-art={art} aria-hidden="true">
      {photo && <img src={photo} alt="" width="72" height="54" loading="lazy" />}
      {drawing && (
        <svg width="72" height="54" viewBox="0 0 72 54" fill="none">
          {drawing}
        </svg>
      )}
    </span>
  );
}
