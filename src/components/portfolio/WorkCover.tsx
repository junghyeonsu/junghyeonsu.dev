import type { ReactNode } from "react";
import type { work } from "@/data/portfolio";

type Cover = (typeof work)[keyof typeof work]["cover"];

const photos: Partial<Record<Cover, string>> = {
  keyboard: "/projects/seed/keyboard.webp",
  site: "/projects/seed/homepage.webp",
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
  assets: (
    <>
      <rect
        x="16"
        y="11"
        width="34"
        height="28"
        rx="4"
        fill="#ffc64a"
        transform="rotate(-16 33 25)"
      />
      <g transform="rotate(9 40 29)">
        <rect x="22" y="14" width="36" height="30" rx="4" fill="white" />
        <rect x="25" y="17" width="30" height="24" rx="2" fill="#95cdff" />
        <circle cx="46.5" cy="24" r="3.7" fill="#fffccb" />
        <path d="m25 32 9-7 12 16H27a2 2 0 0 1-2-2Z" fill="#008c69" />
        <path d="m37 41 11-11 7 5v4a2 2 0 0 1-2 2Z" fill="#58b866" />
      </g>
    </>
  ),
  brand: (
    <g transform="rotate(-14 36 27)">
      <path d="M21 29h7l3 13h-5a2 2 0 0 1-2-1.5Z" fill="#322416" />
      <path d="M28 20c6 0 13-3 20-9v29c-7-6-14-9-20-9Z" fill="#fff2df" />
      <path d="M28 20H18a5.5 5.5 0 0 0 0 11h10Z" fill="#fbbe28" />
      <path d="M48 11v29" stroke="#352416" strokeWidth="3" strokeLinecap="round" />
      <path d="m54 19 3-3m-3 16 3 3m-2-9h5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </g>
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
