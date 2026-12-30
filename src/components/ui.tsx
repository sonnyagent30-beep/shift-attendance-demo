import type { Tone } from "@/data/demo";

export function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

export function Bar({ value, tone = "info" }: { value: number; tone?: "info" | "good" | "warn" | "bad" }) {
  return (
    <div className={`bar ${tone === "info" ? "" : tone}`} role="img" aria-label={`${value}%`}>
      <i style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

export function PageHead({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="page-head">
      <div className="page-kicker">{kicker}</div>
      <h1 className="page-title">{title}</h1>
      {lede && <p className="page-lede">{lede}</p>}
    </div>
  );
}

export function Card({
  title,
  action,
  children,
  pad = true,
  className = "",
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  pad?: boolean;
  className?: string;
}) {
  return (
    <section className={`card${className ? ` ${className}` : ""}`}>
      {title && (
        <div className="card-head">
          <div className="card-title">{title}</div>
          {action}
        </div>
      )}
      <div className={pad ? "card-body" : ""}>{children}</div>
    </section>
  );
}

/** A day cell for the timesheet grid. Tone comes from the hours worked. */
export function DayCell({ hours }: { hours: number }) {
  if (hours === 0) return <span className="day off">–</span>;
  const tone = hours >= 8 ? "full" : "short";
  return <span className={`day ${tone}`}>{hours % 1 === 0 ? hours : hours.toFixed(1)}</span>;
}
