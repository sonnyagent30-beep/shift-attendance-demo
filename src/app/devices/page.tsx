import { counts, deviceNote, terminals } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Terminals" };

export default function Terminals() {
  return (
    <>
      <PageHead
        kicker="Hardware"
        title="Terminals"
        lede="The devices people actually punch on, and whether they are talking to the cloud. A terminal that is offline is not a data problem — it is a queue, and the punches arrive late rather than never."
      />

      <div className="grid g-3">
        <div className="card kpi">
          <div className="kpi-label">Terminals</div>
          <div className="kpi-value num">{counts.terminals}</div>
          <div className="kpi-delta">across three sites</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Offline</div>
          <div className="kpi-value num">{counts.terminalsOffline}</div>
          <div className="kpi-delta">queueing locally, not losing punches</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Events today</div>
          <div className="kpi-value num">68</div>
          <div className="kpi-delta">punches received</div>
        </div>
      </div>

      <div className="stack section-gap">
        {terminals.map((t) => (
          <section className="card" key={t.id}>
            <div className="card-head">
              <div className="inline">
                <span className="card-title">{t.id}</span>
                <span className="mono">{t.mode}</span>
              </div>
              <Badge tone={t.tone}>{t.sync}</Badge>
            </div>
            <div className="card-body">
              <div className="spread" style={{ marginBottom: 10 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{t.site}</div>
                  <div className="muted" style={{ fontSize: 12, marginTop: 2 }}>
                    Last ping {t.lastPing} · {t.events} events today
                  </div>
                </div>
              </div>
              <div className="note">
                <strong>Note.</strong> {t.note}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="grid g-2 section-gap">
        <Card title="Why the device pushes">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            {deviceNote} The alternative — the cloud polling each terminal — means a punch only counts
            if the network happens to be up at that exact moment, which is the wrong way round for
            hardware sitting in a depot with a dodgy uplink.
          </p>
        </Card>
        <Card title="What this screen cannot do">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            It shows whether a terminal is talking, not why it stopped. Firmware versions, reader
            health and power state are the next layer, and they belong in the product — but they are
            not modelled in this demo, because faking them would say nothing useful.
          </p>
        </Card>
      </div>

      <div className="proto-callout section-gap">
        <strong>Note.</strong> Every terminal, ping time and event count here is invented. There is no
        device connected to this page.
      </div>
    </>
  );
}
