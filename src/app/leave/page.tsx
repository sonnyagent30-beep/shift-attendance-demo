import { counts, leave } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Leave" };

export default function Leave() {
  return (
    <>
      <PageHead
        kicker="Entitlements and requests"
        title="Leave"
        lede="A request cannot be approved into a rota that has nobody left to cover it. Leave sits next to the roster for exactly that reason."
      />

      <div className="grid g-3">
        <div className="card kpi">
          <div className="kpi-label">Awaiting approval</div>
          <div className="kpi-value num">{counts.leaveAwaiting}</div>
          <div className="kpi-delta">requests needing a decision</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">On leave today</div>
          <div className="kpi-value num">{counts.onLeave}</div>
          <div className="kpi-delta">covered by another driver</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Annual allowance</div>
          <div className="kpi-value num">18</div>
          <div className="kpi-delta">days per person, per year</div>
        </div>
      </div>

      <Card title="Requests" pad={false}>
        <table>
          <thead>
            <tr>
              <th>Person</th>
              <th>Type</th>
              <th>Dates</th>
              <th>Days</th>
              <th>Balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leave.requests.map((r) => (
              <tr key={r.name + r.dates}>
                <td>
                  <strong>{r.name}</strong>
                </td>
                <td className="muted">{r.type}</td>
                <td>{r.dates}</td>
                <td className="num">{r.days}</td>
                <td className="num">{r.balance}</td>
                <td>
                  <Badge tone={r.tone}>{r.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="two-col section-gap">
        <Card title="Entitlements">
          {leave.policy.map((p) => (
            <div className="row" key={p.label}>
              <div className="row-main">
                <div className="row-title">{p.label}</div>
                <div className="row-sub">
                  {p.used} used of {p.entitlement}
                </div>
              </div>
              <Badge tone={p.tone}>{p.left} left</Badge>
            </div>
          ))}
        </Card>

        <Card title="The approval that is really a rota question">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Grace has asked for five days in early January. The balance is there. The question is
            whether the loading bay can run with one operative fewer during the post-holiday clear-out,
            and that is a rota decision wearing a leave request&apos;s clothes. Approving from a list of
            balances, without seeing the rota, is how a business ends up understaffed in its busiest
            week.
          </p>
          <div className="note" style={{ marginTop: 12 }}>
            <strong>What this demo shows.</strong> The request, the balance and the status. It does not
            show cover planning — that needs the rota, and this is an attendance product, not a
            scheduling one.
          </div>
        </Card>
      </div>
    </>
  );
}
