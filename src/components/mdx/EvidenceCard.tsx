export type EvidenceType = "link" | "post" | "image" | "video" | "github" | "terminal";

export interface EvidenceCardProps {
  id: string;
  type: EvidenceType;
  title: string;
  href?: string;
  thumb?: string;
}

const GITHUB_ICON = (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const SEED_ICON = (
  <svg
    width="48"
    height="48"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="52.5" width="15" height="120" fill="currentColor" />
    <rect
      x="120"
      y="52.5"
      width="15"
      height="120"
      transform="rotate(90 120 52.5)"
      fill="currentColor"
    />
    <rect
      x="107.73"
      y="97.123"
      width="15"
      height="120"
      transform="rotate(135 107.73 97.123)"
      fill="currentColor"
    />
    <rect
      x="22.875"
      y="107.729"
      width="15"
      height="120"
      transform="rotate(-135 22.875 107.729)"
      fill="currentColor"
    />
  </svg>
);

function isSeedHref(href: string | undefined): boolean {
  if (!href) return false;
  return /(^|\/\/)(www\.)?seed-design\.io(\/|$)/.test(href);
}

const LINK_ICON = (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M3 13 13 3M3 3h10v10" />
  </svg>
);

const ZOOM_ICON = (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <circle cx="6.5" cy="6.5" r="4.75" />
    <path d="m10 10 4.5 4.5M4.2 6.5h4.6M6.5 4.2v4.6" />
  </svg>
);

export default function EvidenceCard({ id, type, title, href, thumb }: EvidenceCardProps) {
  const external = !!href && /^(https?:)?\/\//.test(href);
  const zoom = type === "image" && thumb && !href;
  const preview = (
    <>
      <span className="evidence-preview" data-kind={type}>
        {thumb ? (
          <img src={thumb} alt="" loading="lazy" draggable={false} />
        ) : type === "github" ? (
          GITHUB_ICON
        ) : type === "terminal" ? (
          <svg width="60" height="46" viewBox="0 0 60 46" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="58" height="44" rx="8" fill="#20201f" />
            <path
              d="m14 15 8 8-8 8m14 0h17"
              stroke="#baf6bb"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : isSeedHref(href) ? (
          SEED_ICON
        ) : (
          <span>{title}</span>
        )}
      </span>
      <span className="evidence-caption">
        {title}
        {zoom ? ZOOM_ICON : href && LINK_ICON}
      </span>
    </>
  );

  if (zoom) {
    return (
      <button
        type="button"
        id={id}
        data-zoom-src={thumb}
        data-zoom-alt={title}
        className="evidence-card cursor-zoom-in"
      >
        {preview}
      </button>
    );
  }

  if (href) {
    return (
      <a
        id={id}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="evidence-card no-underline"
        draggable={false}
      >
        {preview}
      </a>
    );
  }

  return (
    <div id={id} className="evidence-card">
      {preview}
    </div>
  );
}
