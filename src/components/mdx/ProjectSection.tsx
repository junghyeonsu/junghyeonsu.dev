import type { ReactNode } from "react";
import WorkCover from "@/components/portfolio/WorkCover";
import { work } from "@/data/portfolio";

interface ProjectSectionProps {
  project: keyof typeof work;
  title: string;
  summary: string;
  children: ReactNode;
}

export default function ProjectSection({ project, title, summary, children }: ProjectSectionProps) {
  const { cover, period } = work[project];

  return (
    <details className="portfolio-project" id={`work-${project}`}>
      <summary>
        <WorkCover art={cover} />
        <h4>{title}</h4>
        <span className="work-brief">{summary}</span>
        <span className="work-period">{period}</span>
        <svg
          className="work-disclosure"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2.5 9h13" />
          <path d="M9 2.5v13" />
        </svg>
      </summary>
      <div className="work-detail">{children}</div>
    </details>
  );
}
