import Link from "next/link";
import { brand } from "@/data/demo";
import { Card, PageHead } from "@/components/ui";

export const metadata = { title: "About this demo" };

const screens = [
  ["Today", "The three things a supervisor needs at the start of a shift, in order."],
  ["People", "The roster as one record — shift, person, and where they are right now."],
  ["Timesheets", "Hours per person per day, exceptions flagged before payroll sees them."],
  ["Leave", "Requests, balances, and the rota question hiding behind each one."],
  ["Terminals", "The devices people punch on, and whether they are talking to the cloud."],
  ["Reports", "Nine weeks of attendance, with a comparison or a threshold on every panel."],
];

const missing = [
  ["No terminals", "Nothing is connected. No fingerprint reader, no PIN pad, no device anywhere."],
  ["No database", "Every name, shift and hour is a constant in a file. A reload returns the same Tuesday."],
  ["No auth", "No accounts, no permissions, no way in or out."],
  ["No payroll export", "Hours are shown, not handed to a payroll system."],
  ["No scheduling", "Rota planning is deliberately out of scope — attendance is the product."],
];

export default function About() {
  return (
    <>
      <PageHead
        kicker="Demo"
        title="About this demo"
        lede="A front-end concept of an attendance and time product. It exists to show how the screens fit together — not to represent a system anyone is running."
      />

      <div className="proto-callout" style={{ marginBottom: 16 }}>
        <strong>Read this first.</strong> {brand.prototypeNote} There is no terminal, no database and no
        way to change anything.
      </div>

      <Card title="What is in the demo" pad={false}>
        <table>
          <thead>
            <tr>
              <th>Screen</th>
              <th>What it demonstrates</th>
            </tr>
          </thead>
          <tbody>
            {screens.map(([name, desc]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid g-2 section-gap">
        <Card title="What is deliberately not in it">
          <ul>
            {missing.map(([name, desc]) => (
              <li key={name} className="row" style={{ alignItems: "flex-start" }}>
                <div className="row-main">
                  <div className="row-title">{name}</div>
                  <div className="row-sub" style={{ lineHeight: 1.6, marginTop: 3 }}>
                    {desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="stack">
          <Card title="The design position">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              Attendance is a product for the ten minutes at the start of a shift, when a supervisor has
              thirty people arriving and a phone in their hand. So every screen answers one question:
              who is not where they should be, and why. Lateness is shown with its context, absences
              without leave are separated from planned absences, and a dead terminal is reported as a
              cause rather than appearing as two people who simply did not turn up.
            </p>
          </Card>

          <Card title="The rule that matters">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              A device that cannot reach the cloud must keep queueing locally. Punches arrive late, not
              never. Almost every bad attendance record in a workplace with real hardware comes from
              somewhere that assumed the network was permanent.
            </p>
          </Card>

          <Card title="Built by">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              Designed and built as a portfolio piece. Front end only: React, Next.js, static export.
              <br />
              <Link href="/" className="card-link" style={{ display: "inline-block", marginTop: 8 }}>
                ← Back to today
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
