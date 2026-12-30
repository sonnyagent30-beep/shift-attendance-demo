import { counts, timesheet } from "@/data/demo";
import { Badge, Card, DayCell, PageHead } from "@/components/ui";

export const metadata = { title: "Timesheets" };

const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Timesheets() {
  return (
    <>
      <PageHead
        kicker="Week 52"
        title="Timesheets"
        lede="Hours per person for the week, with the exceptions already flagged. Nothing is approved until the hours are right — that is the point of doing this before payroll, not after."
      />

      <div className="grid g-3">
        <div className="card kpi">
          <div className="kpi-label">Regular hours</div>
          <div className="kpi-value num">{timesheet.totals.regular}</div>
          <div className="kpi-delta">this week, all staff</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Overtime</div>
          <div className="kpi-value num">{timesheet.totals.overtime}</div>
          <div className="kpi-delta">hours crossing the threshold</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Pending approval</div>
          <div className="kpi-value num">{counts.timesheetPending}</div>
          <div className="kpi-delta">sheets waiting on a manager</div>
        </div>
      </div>

      <Card title={timesheet.week} pad={false}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Person</th>
                {dayNames.map((d) => (
                  <th key={d} style={{ textAlign: "center" }}>
                    {d}
                  </th>
                ))}
                <th style={{ textAlign: "right" }}>Regular</th>
                <th style={{ textAlign: "right" }}>Overtime</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {timesheet.rows.map((r) => (
                <tr key={r.name}>
                  <td>
                    <strong>{r.name}</strong>
                    <div className="mono">{r.role}</div>
                  </td>
                  {r.days.map((h, i) => (
                    <td key={i} style={{ textAlign: "center" }}>
                      <DayCell hours={h} />
                    </td>
                  ))}
                  <td className="num" style={{ textAlign: "right" }}>
                    <strong>{r.regular}</strong>
                  </td>
                  <td className="num" style={{ textAlign: "right" }}>
                    {r.overtime || "—"}
                  </td>
                  <td>
                    <Badge tone={r.tone}>{r.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="two-col section-gap">
        <Card title="What the colours mean">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Green is a full shift. Amber is short — someone left early, arrived late, or had a
            terminal fail mid-day. A dash is a day off. The aim is that a manager can scan a week and
            see the shape of it without reading a single number.
          </p>
        </Card>
        <Card title="Why approval is a step, not a formality">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Approval is where an exception becomes a decision. Three missing clock-outs on this sheet
            mean three conversations before hours are finalised — and the sheet records who confirmed
            them, so payroll is not guessing in February about a week in December.
          </p>
        </Card>
      </div>
    </>
  );
}
