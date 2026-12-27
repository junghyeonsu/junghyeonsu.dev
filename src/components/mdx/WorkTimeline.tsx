import type { CSSProperties } from "react";

interface TimelineItem {
  id: string;
  company: string;
  team: string;
  role: string;
  companyLogo?: string;
  startYear: number;
  startMonth: number;
  endYear?: number;
  endMonth?: number;
  color: string;
}

interface WorkTimelineProps {
  items: TimelineItem[];
}

const TIMELINE_START = 2022;

function getMonthOffset(year: number, month: number): number {
  return (year - TIMELINE_START) * 12 + (month - 1);
}

function calculateBarPosition(
  item: TimelineItem,
  totalMonths: number,
  now: Date,
): { left: number; width: number } {
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  const startOffset = getMonthOffset(item.startYear, item.startMonth);
  const endOffset =
    item.endYear && item.endMonth
      ? getMonthOffset(item.endYear, item.endMonth)
      : getMonthOffset(currentYear, currentMonth);

  const left = (startOffset / totalMonths) * 100;
  const width = (Math.max(1, endOffset - startOffset + 1) / totalMonths) * 100;

  return { left, width };
}

function formatDuration(item: TimelineItem, now: Date): string {
  const endYear = item.endYear ?? now.getFullYear();
  const endMonth = item.endMonth ?? now.getMonth() + 1;

  const totalMonths = (endYear - item.startYear) * 12 + (endMonth - item.startMonth);

  if (!item.endYear && totalMonths === 0) {
    return "<1 mo";
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) {
    return `${months} mo`;
  }
  if (months === 0) {
    return years === 1 ? "1 yr" : `${years} yrs`;
  }
  return years === 1 ? `1 yr ${months} mo` : `${years} yrs ${months} mo`;
}

function sortItems(items: TimelineItem[]): TimelineItem[] {
  return [...items].sort((a, b) => {
    const aIsOngoing = !a.endYear;
    const bIsOngoing = !b.endYear;

    if (aIsOngoing && bIsOngoing) {
      const aStart = a.startYear * 12 + a.startMonth;
      const bStart = b.startYear * 12 + b.startMonth;
      return aStart - bStart;
    }

    if (aIsOngoing) return -1;
    if (bIsOngoing) return 1;

    const aEnd = a.endYear! * 12 + a.endMonth!;
    const bEnd = b.endYear! * 12 + b.endMonth!;
    return bEnd - aEnd;
  });
}

export default function WorkTimeline({ items }: WorkTimelineProps) {
  const now = new Date();
  const sortedItems = sortItems(items);
  const latestItemYear = items.reduce(
    (latestYear, item) => Math.max(latestYear, item.startYear, item.endYear ?? item.startYear),
    TIMELINE_START,
  );
  const timelineEnd = Math.max(now.getFullYear(), latestItemYear);
  const totalMonths = (timelineEnd - TIMELINE_START + 1) * 12;

  const years = Array.from(
    { length: timelineEnd - TIMELINE_START + 1 },
    (_, i) => TIMELINE_START + i,
  );

  const company = sortedItems[0];
  if (!company) return null;
  const singleCompany = sortedItems.every((item) => item.company === company.company);

  return (
    <div className="career" style={{ "--years": years.length } as CSSProperties}>
      {singleCompany && (
        <div className="career-company">
          {company.companyLogo && <img src={company.companyLogo} alt="" />}
          {company.company}
        </div>
      )}

      <div className="career-years" aria-hidden="true">
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
      {sortedItems.map((item, index) => {
        const { left, width } = calculateBarPosition(item, totalMonths, now);

        return (
          <div
            key={item.id}
            className="career-entry"
            style={{ "--lane": index + 2, "--color": item.color } as CSSProperties}
          >
            <div className="career-info">
              <strong>
                {!singleCompany && `${item.company} · `}
                {item.team}
              </strong>
              <span className="career-role">{item.role}</span>
              <span className="career-dates">
                {item.startYear}.{String(item.startMonth).padStart(2, "0")} –{" "}
                {item.endYear
                  ? `${item.endYear}.${String(item.endMonth).padStart(2, "0")}`
                  : "Present"}{" "}
                ({formatDuration(item, now)})
              </span>
            </div>
            <div className="career-track" aria-hidden="true">
              <span style={{ left: `${left}%`, width: `${width}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
