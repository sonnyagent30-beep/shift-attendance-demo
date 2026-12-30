import { reports } from "@/data/demo";
import { Badge, Bar, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Reports" };

export default function Reports() {
  const maxRate = Math.max(...reports.rateSeries);

  return (
    <>
      <PageHead
        kicker="Last 9 weeks"
        title="Reports"
        lede="What attendance is actually doing, rather than what today's board looks like. A single bad morning is weather; nine weeks of one is climate."
      />

      <div className="grid g-4">
        <div className="card kpi">
          <div className="kpi-label">Attendance rate</div>
          <div className="kpi-value num">{reports.attendanceRate}%</div>
          <div className="kpi-delta">this week</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Late arrivals</div>
          <div className="kpi-value num">{reports.lateness.total}</div>
          <div className="kpi-delta">today, across 41 on shift</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Overtime</div>
          <div className="kpi-value num">{reports.overtime.hours}h</div>
          <div className="kpi-delta">{reports.overtime.cost} at cost</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Exceptions</div>
          <div className="kpi-value num">6</div>
          <div className="kpi-delta">this week, all types</div>
        </div>
      </div>

      <div className="grid split section-gap">
        <Card title="Attendance rate — last 9 weeks">
          <div className="inline" style={{ justifyContent: "space-between", marginBottom: 12 }}>
            <span className="num" style={{ fontSize: 22, fontWeight: 700 }}>
              {reports.attendanceRate}%
            </span>
            <span className="mono">peak {maxRate}%</span>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            {reports.rateSeries.map((v, i) => (
              <div key={i} className="inline" style={{ gap: 10 }}>
                <span className="mono" style={{ width: 46 }}>
                  W{44 + i}
                </span>
                <div style={{ flex: 1 }}>
                  <Bar value={(v / 100) * 100} tone={v < 93 ? "warn" : "good"} />
                </div>
                <span className="num" style={{ width: 42, textAlign: "right", fontSize: 11 }}>
                  {v}%
                </span>
              </div>
            ))}
          </div>
          <div className="note" style={{ marginTop: 14 }}>
            <strong>Week 47 was the wobble.</strong> 92.6% — a terminal outage at the Lekki gate that
            went unreported for two days. The rate came back once someone noticed, which is the point:
            the number moved for a hardware reason, not a people reason.
          </div>
        </Card>

        <div className="stack">
          <Card title="Lateness today">
            {reports.lateness.breakdown.map((b) => (
              <div className="row" key={b.label}>
                <div className="row-main">
                  <div className="row-title">{b.label}</div>
                </div>
                <span className="num" style={{ fontSize: 12 }}>
                  {b.value}
                </span>
              </div>
            ))}
            <div className="note" style={{ marginTop: 10 }}>
              <strong>One late arrival is not a pattern.</strong> Three across 41 people is a normal
              morning. It becomes worth acting on at roughly one in ten, sustained — and the report
              exists to tell the difference.
            </div>
          </Card>

          <Card title="Exceptions this week">
            {reports.exceptions.map((e) => (
              <div className="row" key={e.label}>
                <div className="row-main">
                  <div className="row-title">{e.label}</div>
                  <div className="row-sub">{e.note}</div>
                </div>
                <span className="num" style={{ fontSize: 12 }}>
                  {e.value}
                </span>
              </div>
            ))}
          </Card>
        </div>
      </div>

      <div className="two-col section-gap">
        <Card title="Overtime">
          <div className="row" style={{ paddingTop: 0 }}>
            <div className="row-main">
              <div className="row-title">2 hours this week</div>
              <div className="row-sub">{reports.overtime.note}</div>
            </div>
            <Badge tone="warn">Watch</Badge>
          </div>
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7, marginTop: 10 }}>
            Two hours of overtime is not a problem on its own. The same two hours every week for a
            quarter is a rota that has been running short, dressed up as overtime.
          </p>
        </Card>
        <Card title="What a report should answer">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Not &ldquo;what happened&rdquo; — a table answers that. A report answers &ldquo;is this
            different from last time, and does it matter&rdquo;. Every panel here carries either a
            comparison or a threshold, because a figure with nothing to compare against is noise a
            manager has to interpret for themselves.
          </p>
        </Card>
      </div>

      <div className="proto-callout section-gap">
        <strong>Note.</strong> These figures are invented to demonstrate the shape of the report, not
        to describe a real workplace.
      </div>
    </>
  );
}
