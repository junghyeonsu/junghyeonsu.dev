interface EvidenceRefProps {
  n: number;
  lang?: "ko" | "en";
  to: string;
}

export default function EvidenceRef({ n, to, lang }: EvidenceRefProps) {
  const targetId = to.startsWith("#") ? to.slice(1) : to;

  return (
    <a
      href={`#${targetId}`}
      data-evidence-target={targetId}
      className="no-underline whitespace-nowrap align-super text-xs font-semibold leading-none text-[var(--soft)] hover:text-[var(--accent)]"
      aria-label={`${lang === "en" ? "Reference" : "자료"} ${n}`}
      aria-describedby={targetId}
    >
      &nbsp;[{n}]
    </a>
  );
}
