# Shift — attendance demo

A front-end demo of an attendance and time product, built as a portfolio piece.

**This is a concept, not a running system.** Nothing is connected to a terminal. There is no database,
no authentication and no real attendance. The company, its people, terminals and hours are invented so
the screens have something believable to render.

## What it demonstrates

| Screen | What it shows |
| --- | --- |
| Today | The start-of-shift view: who is in, who is late, who has not punched, and why |
| People | The roster as one record — shift, person, and where they are right now |
| Timesheets | Hours per person per day, exceptions flagged before payroll sees them |
| Leave | Requests, balances, and the rota question hiding behind each one |
| Terminals | The devices people punch on, and whether they are talking to the cloud |
| Reports | Nine weeks of attendance, with a comparison or a threshold on every panel |
| About | What the demo is and deliberately is not |

## Stack

Next.js 16 with `output: "export"` — fully static, no runtime. React 19, TypeScript, hand-written CSS.
Deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev
npm run build   # writes a static site to out/
```

`basePath` is set to `/shift-demo` in `next.config.mjs` to match the Pages URL, and the icon path in
`src/app/layout.tsx` repeats it.

## Conventions

- **Counts are derived, never typed.** `src/data/demo.ts` computes every figure from the roster array,
  so the KPI cards, the summary sentence and the exceptions table cannot disagree.
- **Severity has an order.** Absent outranks not-clocked outranks late, and lateness sorts by minutes.
- **A dead terminal is a cause, not an absence.** Someone who cannot punch is shown as waiting on
  hardware, not as a missing person — and the outage time is placed so it cannot contradict punches
  that already arrived.
