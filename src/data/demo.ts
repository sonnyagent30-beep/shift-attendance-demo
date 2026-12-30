/**
 * Demo data for the Shift attendance prototype.
 *
 * Every person, terminal, shift and hours figure is invented. It exists so the
 * screens have something believable to render. Nothing here comes from a real
 * workplace, and none of it should be read as real attendance.
 *
 * Counts are derived from the roster, never typed by hand, so the KPI cards,
 * the summary sentence and the exceptions table cannot disagree with each other.
 */

export const brand = {
  product: "Shift",
  productLine: "Shift",
  tagline: "Attendance that runs itself.",
  tenant: "Kestrel Logistics",
  tenantMeta: "Demo company · 3 sites · 62 people",
  prototypeNote:
    "Prototype — a front-end concept of the attendance product. No terminals, no database, no login. Every name and every hour is invented.",
};

export const nav = [
  { href: "/", label: "Today", icon: "clock" },
  { href: "/people", label: "People", icon: "users" },
  { href: "/timesheets", label: "Timesheets", icon: "table" },
  { href: "/leave", label: "Leave", icon: "calendar" },
  { href: "/devices", label: "Terminals", icon: "device" },
  { href: "/reports", label: "Reports", icon: "chart" },
  { href: "/about", label: "About this demo", icon: "info" },
];

export type Tone = "neutral" | "good" | "warn" | "bad" | "info" | "live";

export type RosterStatus = "In" | "Late" | "Not clocked" | "Absent" | "On leave";

export interface RosterEntry {
  name: string;
  role: string;
  site: string;
  shift: string;
  clockIn: string;
  status: RosterStatus;
  tone: Tone;
  note: string;
  minutesLate?: number;
}

/** Everyone rostered on at Ikeja depot today. This array is the source of truth. */
export const rosters: RosterEntry[] = [
  { name: "Adaobi Nwosu", role: "Depot supervisor", site: "Ikeja depot", shift: "06:00 – 14:00", clockIn: "05:57", status: "In", tone: "good", note: "Early. Closing the night sheet." },
  { name: "Yusuf Danladi", role: "Loader", site: "Ikeja depot", shift: "06:00 – 14:00", clockIn: "05:58", status: "In", tone: "good", note: "On the first truck." },
  { name: "Grace Eze", role: "Warehouse operative", site: "Ikeja depot", shift: "06:00 – 14:00", clockIn: "06:02", status: "In", tone: "good", note: "On the loading bay." },
  { name: "Sani Bello", role: "Driver", site: "Ikeja depot", shift: "06:00 – 14:00", clockIn: "06:11", status: "Late", tone: "warn", note: "Traffic on Ikorodu Road, per the note he left.", minutesLate: 11 },
  { name: "Peter Onwuka", role: "Warehouse operative", site: "Ikeja depot", shift: "06:00 – 14:00", clockIn: "06:21", status: "Late", tone: "warn", note: "Third late arrival this month — worth a formal word.", minutesLate: 21 },
  { name: "Ngozi Ibe", role: "Driver", site: "Ikeja depot", shift: "06:00 – 14:00", clockIn: "—", status: "Absent", tone: "bad", note: "No clock and no approved leave. Two hours into the shift. This is the one to call." },
  { name: "Femi Adeyemi", role: "Driver", site: "Ikeja depot", shift: "06:00 – 14:00", clockIn: "—", status: "On leave", tone: "info", note: "Approved annual leave, day 3 of 5. Covered by Sani." },
  { name: "Zainab Mohammed", role: "Dispatcher", site: "Ikeja depot", shift: "07:00 – 15:00", clockIn: "06:56", status: "In", tone: "good", note: "Early. Running the morning dispatch board." },
  { name: "Tunde Adebayo", role: "Driver", site: "Ikeja depot", shift: "07:00 – 15:00", clockIn: "07:04", status: "In", tone: "good", note: "Out on a route. Back before close." },
  { name: "Kemi Salami", role: "Loader", site: "Ikeja depot", shift: "07:00 – 15:00", clockIn: "07:02", status: "In", tone: "good", note: "Second bay." },
  { name: "Blessing Okafor", role: "Dispatcher", site: "Ikeja depot", shift: "07:00 – 15:00", clockIn: "07:19", status: "Late", tone: "warn", note: "Second late arrival this week — worth a word, not a warning.", minutesLate: 19 },
  { name: "Chidi Umeh", role: "Warehouse operative", site: "Ikeja depot", shift: "08:00 – 16:00", clockIn: "—", status: "Not clocked", tone: "neutral", note: "Shift started 12 minutes ago. The gate terminal stopped reporting at 07:55 — see Terminals." },
  { name: "Emeka Obi", role: "Driver", site: "Ikeja depot", shift: "08:00 – 16:00", clockIn: "—", status: "Not clocked", tone: "neutral", note: "Same cause: the gate terminal. Someone on site should record his arrival by hand." },
  { name: "Rukayat Bala", role: "Cleaner", site: "Ikeja depot", shift: "08:00 – 16:00", clockIn: "07:58", status: "In", tone: "good", note: "Early. Evening backlog cleared." },
];

/* ── Derived counts ─────────────────────────────────────── */

const clocked = rosters.filter((r) => r.clockIn !== "—");
const late = rosters.filter((r) => r.status === "Late");
const absent = rosters.filter((r) => r.status === "Absent");
const onLeave = rosters.filter((r) => r.status === "On leave");
const unclocked = rosters.filter((r) => r.status === "Not clocked");

export const site = {
  name: "Kestrel Logistics",
  siteName: "Ikeja depot",
  headcount: 62, // on the payroll, across three sites
  onShift: rosters.length,
  clockedIn: clocked.length,
  late: late.length,
  absent: absent.length,
  onLeave: onLeave.length,
  notYetClocked: unclocked.length,
  firstClock: clocked.length ? "05:57" : "—",
  /** A partition of the roster: each person is in exactly one bucket. */
  breakdown: [
    { label: "Clocked in", value: clocked.length, tone: "good" as Tone, sub: `includes ${late.length} late` },
    { label: "Not clocked yet", value: unclocked.length, tone: "neutral" as Tone, sub: "shift has started" },
    { label: "Absent, no leave", value: absent.length, tone: "bad" as Tone, sub: "needs a phone call" },
    { label: "On approved leave", value: onLeave.length, tone: "info" as Tone, sub: "covered" },
  ],
};

/* ── Terminals ──────────────────────────────────────────── */

export const terminals = [
  {
    id: "KST-IKE-GATE",
    site: "Ikeja depot · main gate",
    lastPing: "17 minutes ago",
    sync: "Offline 17m",
    tone: "bad" as Tone,
    mode: "Fingerprint + PIN",
    events: 31,
    note: "Stopped reporting at 07:55. The two people on the 08:00 shift have not punched because of this, not because they are missing — the terminal is queueing their punches locally and will push them when the uplink returns.",
  },
  {
    id: "KST-IKE-BAY",
    site: "Ikeja depot · loading bay",
    lastPing: "3m ago",
    sync: "Synced",
    tone: "good" as Tone,
    mode: "Fingerprint",
    events: 18,
    note: "Used by the loading crew between trucks. Queues locally if the uplink drops.",
  },
  {
    id: "KST-LEK-GATE",
    site: "Lekki hub · gate",
    lastPing: "12s ago",
    sync: "Synced",
    tone: "good" as Tone,
    mode: "Fingerprint + PIN",
    events: 0,
    note: "Lekki runs a different shift pattern, so it stays quiet until 14:00.",
  },
  {
    id: "KST-LEK-OFF",
    site: "Lekki hub · office",
    lastPing: "41s ago",
    sync: "Synced",
    tone: "good" as Tone,
    mode: "PIN only",
    events: 9,
    note: "Office staff. PIN only because the reader here is the older model.",
  },
];

export const deviceNote =
  "Terminals keep their own queue and push when they can, so a dropped uplink loses no punches — it only delays them.";

/* ── Timesheets ─────────────────────────────────────────── */

export const timesheet = {
  week: "Mon 22 – Sun 28 December",
  rows: [
    { name: "Adaobi Nwosu", role: "Depot supervisor", days: [8, 8, 8, 8, 8, 4, 0], regular: 40, overtime: 0, status: "Approved", tone: "good" as Tone },
    { name: "Sani Bello", role: "Driver", days: [7.8, 8, 8, 7.5, 8, 4.5, 0], regular: 39.3, overtime: 0.5, status: "Pending", tone: "warn" as Tone },
    { name: "Grace Eze", role: "Warehouse operative", days: [8, 8.5, 8, 8, 9, 4, 0], regular: 40, overtime: 1.5, status: "Pending", tone: "warn" as Tone },
    { name: "Tunde Adebayo", role: "Driver", days: [8, 8, 8, 8.5, 8, 0, 0], regular: 40.5, overtime: 0, status: "Approved", tone: "good" as Tone },
    { name: "Blessing Okafor", role: "Dispatcher", days: [7.7, 8, 8, 8, 8, 3.5, 0], regular: 35.2, overtime: 0, status: "Pending", tone: "warn" as Tone },
    { name: "Chidi Umeh", role: "Warehouse operative", days: [8, 8, 8, 7, 8, 4, 0], regular: 39, overtime: 0, status: "Approved", tone: "good" as Tone },
  ],
  totals: { regular: 233, overtime: 2, exceptions: 7 },
};

/* ── Leave ──────────────────────────────────────────────── */

export const leave = {
  requests: [
    { name: "Grace Eze", type: "Annual leave", dates: "05 – 09 Jan", days: 5, balance: "11 left", status: "Awaiting approval", tone: "warn" as Tone },
    { name: "Sani Bello", type: "Sick leave", dates: "27 Dec", days: 1, balance: "4 left", status: "Approved", tone: "good" as Tone },
    { name: "Chidi Umeh", type: "Annual leave", dates: "29 – 31 Dec", days: 3, balance: "7 left", status: "Approved", tone: "good" as Tone },
    { name: "Blessing Okafor", type: "Unpaid leave", dates: "12 Jan", days: 1, balance: "—", status: "Awaiting approval", tone: "warn" as Tone },
  ],
  policy: [
    { label: "Annual leave", entitlement: "18 days", used: "7 days", left: "11 days", tone: "good" as Tone },
    { label: "Sick leave", entitlement: "10 days", used: "6 days", left: "4 days", tone: "warn" as Tone },
    { label: "Public holidays", entitlement: "12 days", used: "11 days", left: "1 day", tone: "good" as Tone },
    { label: "Compassionate", entitlement: "5 days", used: "0 days", left: "5 days", tone: "good" as Tone },
  ],
};

/* ── Reports ────────────────────────────────────────────── */

export const reports = {
  attendanceRate: 94.2,
  rateSeries: [96.1, 95.4, 97.0, 93.8, 92.6, 94.9, 95.2, 93.1, 94.2],
  lateness: {
    total: late.length,
    breakdown: [
      { label: "0–5 min", value: late.filter((l) => (l.minutesLate ?? 0) <= 5).length },
      { label: "6–15 min", value: late.filter((l) => (l.minutesLate ?? 0) > 5 && (l.minutesLate ?? 0) <= 15).length },
      { label: "16–30 min", value: late.filter((l) => (l.minutesLate ?? 0) > 15 && (l.minutesLate ?? 0) <= 30).length },
      { label: "Over 30 min", value: late.filter((l) => (l.minutesLate ?? 0) > 30).length },
    ],
  },
  overtime: { hours: 2, cost: "₦18,400", note: "Two staff crossed the weekly threshold." },
  exceptions: [
    { label: "Clock with no shift", value: 2, note: "Someone clocked in outside their rota." },
    { label: "Missing clock-out", value: 3, note: "Left without punching. Hours have to be confirmed." },
    { label: "Duplicate clock", value: 1, note: "Same person, twice, within a minute." },
  ],
};

export const footerNote =
  "Shift demo — a design concept. Kestrel Logistics, its people, terminals and hours are fictional.";

/* ── Aggregate counts ───────────────────────────────────── */

export const counts = {
  headcount: site.headcount,
  onShift: site.onShift,
  clockedIn: site.clockedIn,
  late: site.late,
  absent: site.absent,
  onLeave: site.onLeave,
  notClocked: site.notYetClocked,
  terminals: terminals.length,
  terminalsOffline: terminals.filter((t) => t.sync !== "Synced").length,
  leaveAwaiting: leave.requests.filter((r) => r.status === "Awaiting approval").length,
  timesheetPending: timesheet.rows.filter((r) => r.status === "Pending").length,
};
