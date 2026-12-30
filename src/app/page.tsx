import Link from "next/link";
import { rosters, site } from "@/data/demo";
import { Badge, Bar, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Today" };

// Severity order: someone who never arrived outranks someone who arrived late.
const severity: Record<string, number> = { Absent: 0, "Not clocked": 1, Late: 2, In: 3, "On leave": 4 };

export default function Today() {
  const exceptions = rosters
    .filter((r) => r.status === "Absent" || r.status === "Not clocked" || r.status === "Late")
    .sort((a, b) => {
      const s = severity[a.status] - severity[b.status];
      if (s !== 0) return s;
      return (b.minutesLate ?? 0) - (a.minutesLate ?? 0);
    });

  const inNow = rosters.filter((r) => r.status === "In");
  const absent = rosters.filter((r) => r.status === "Absent");
  const elsewhere = site.headcount - site.onShift;

  const kpis = [
    {
      label: "Rostered today",
      value: String(site.onShift),
      delta: `${site.clockedIn} clocked · ${site.notYetClocked} no punch · ${site.absent} absent · ${site.onLeave} on leave`,
    },
    {
      label: "Clocked in",
      value: String(site.clockedIn),
      delta: `${site.late} of them late`,
    },
    {
      label: "No punch recorded",
      value: String(site.notYetClocked),
      delta: "gate terminal is down",
    },
    {
      label: "Absent",
      value: String(site.absent),
      delta: "no clock, no leave",
    },
  ];

  return (
    <>
      <PageHead
        kicker="Tuesday 29 December · Ikeja depot"
        title="Good morning, Adaobi"
        lede={`${site.late} people are late and ${site.notYetClocked} have not punched — all of the second group because the gate terminal went down at 07:55. One driver has neither a clock nor approved leave.`}
      />

      <div className="grid g-4">
        {kpis.map((k) => (
          <div className="card kpi" key={k.label}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value num">{k.value}</div>
            <div className="kpi-delta">{k.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid split section-gap">
        <Card
          title={`Exceptions · ${exceptions.length}`}
          action={
            <Link href="/people" className="card-link">
              Full roster →
            </Link>
          }
          pad={false}
        >
          <table>
            <thead>
              <tr>
                <th>Person</th>
                <th>Shift</th>
                <th>Punch</th>
                <th>Late by</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {exceptions.map((r) => (
                <tr key={r.name}>
                  <td>
                    <strong>{r.name}</strong>
                    <div className="mono">{r.role}</div>
                  </td>
                  <td className="num">{r.shift}</td>
                  <td className="num">{r.clockIn}</td>
                  <td className="num">{r.minutesLate ? `${r.minutesLate} min` : "—"}</td>
                  <td>
                    <Badge tone={r.tone}>{r.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="stack">
          <Card title={`Roster split · ${site.onShift} on shift`}>
            {site.breakdown.map((b) => (
              <div className="row" key={b.label}>
                <div className="row-main" style={{ flex: 1 }}>
                  <div className="inline" style={{ justifyContent: "space-between", marginBottom: 4 }}>
                    <span className="row-title">{b.label}</span>
                    <span className="num" style={{ fontSize: 12 }}>
                      {b.value}
                    </span>
                  </div>
                  <Bar
                    value={(b.value / site.onShift) * 100}
                    tone={b.tone === "good" ? "good" : b.tone === "warn" ? "warn" : b.tone === "bad" ? "bad" : "info"}
                  />
                  <div className="mono" style={{ marginTop: 4 }}>
                    {b.sub}
                  </div>
                </div>
              </div>
            ))}
            <div className="note" style={{ marginTop: 10 }}>
              <strong>Where the other {elsewhere} are.</strong> {site.headcount} on the payroll,{" "}
              {site.onShift} on today&apos;s shift at this depot. The remainder are on rest days or
              rostered at the Lekki hub.
            </div>
          </Card>

          <Card
            title="The terminal that caused this"
            action={
              <Link href="/devices" className="card-link">
                Terminals →
              </Link>
            }
          >
            <div className="row" style={{ paddingTop: 0 }}>
              <div className="row-main">
                <div className="row-title">Ikeja depot · main gate</div>
                <div className="row-sub">Offline since 07:55 · queueing punches locally</div>
              </div>
              <Badge tone="bad">Offline</Badge>
            </div>
            <div className="note" style={{ marginTop: 10 }}>
              <strong>Why two people show as unclocked.</strong> They are on site — the terminal simply
              is not reporting. Their punches are queued on the device and will arrive when the uplink
              returns. Nobody is missing; the record is just behind.
            </div>
          </Card>
        </div>
      </div>

      <div className="grid g-2 section-gap">
        <Card title={`Clocked in · ${inNow.length}`}>
          {inNow.map((r) => (
            <div className="row" key={r.name}>
              <div className="row-main">
                <div className="row-title">{r.name}</div>
                <div className="row-sub">{r.role}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="num" style={{ fontSize: 12 }}>
                  {r.clockIn}
                </div>
                <div className="mono">{r.shift}</div>
              </div>
            </div>
          ))}
        </Card>

        <Card title="The one that needs a phone call">
          {absent.map((r) => (
            <div className="row" key={r.name} style={{ paddingTop: 0, borderBottom: "none" }}>
              <div className="row-main">
                <div className="row-title">{r.name}</div>
                <div className="row-sub">
                  {r.role} · {r.shift}
                </div>
              </div>
              <Badge tone="bad">Absent</Badge>
            </div>
          ))}
          <div className="note">
            <strong>No clock and no approved leave.</strong> Two hours into the shift. This is the only
            case on today&apos;s board that cannot be resolved by the system — it needs a human to ring
            her and find out whether she is sick, stuck, or has left without notice. Everything else
            here resolves itself.
          </div>
        </Card>
      </div>

      <div className="proto-callout section-gap">
        <strong>What you are looking at.</strong> This is a front-end demo of Shift — a design concept,
        not a live system. Kestrel Logistics, its people, terminals and hours are invented. No button
        here records or changes anything.
      </div>
    </>
  );
}
