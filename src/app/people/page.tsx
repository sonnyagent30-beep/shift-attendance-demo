import { counts, rosters, site } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "People" };

export default function People() {
  return (
    <>
      <PageHead
        kicker="Roster"
        title="People"
        lede="Everyone on the payroll, their shift, and where they are right now. Roster and attendance are the same record — a shift change cannot drift away from who actually worked."
      />

      <div className="grid g-3">
        <div className="card kpi">
          <div className="kpi-label">On the payroll</div>
          <div className="kpi-value num">{site.headcount}</div>
          <div className="kpi-delta">across three sites</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">On shift now</div>
          <div className="kpi-value num">{site.onShift}</div>
          <div className="kpi-delta">{counts.clockedIn} have punched</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Exceptions today</div>
          <div className="kpi-value num">{counts.late + counts.absent + counts.notClocked}</div>
          <div className="kpi-delta">late, absent or unclocked</div>
        </div>
      </div>

      <Card title="Roster — today" pad={false}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Person</th>
                <th>Role</th>
                <th>Site</th>
                <th>Shift</th>
                <th>Punch</th>
                <th>Status</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {rosters.map((r) => (
                <tr key={r.name}>
                  <td>
                    <strong>{r.name}</strong>
                  </td>
                  <td className="muted">{r.role}</td>
                  <td className="muted">{r.site}</td>
                  <td className="num">{r.shift}</td>
                  <td className="num">{r.clockIn}</td>
                  <td>
                    <Badge tone={r.tone}>{r.status}</Badge>
                  </td>
                  <td style={{ maxWidth: 320 }}>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="two-col section-gap">
        <Card title="Roster is not a separate spreadsheet">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            A shift change writes to the same record attendance reads from. That matters more than it
            sounds: the usual failure is a roster edited in one place and hours computed from another,
            so somebody is paid for a shift that never existed or owes for one that did.
          </p>
        </Card>
        <Card title="What the note column is for">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Context a manager needs and a machine cannot supply — the reason for a lateness, the fact
            that a missing punch is a dead terminal rather than a missing person. Notes sit next to the
            record they explain, not in a chat thread from three weeks ago.
          </p>
        </Card>
      </div>
    </>
  );
}
