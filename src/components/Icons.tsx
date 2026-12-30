type P = { className?: string };

const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ClockIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function UsersIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16.5 5.5a3 3 0 0 1 0 5.6" />
      <path d="M18 14.5a6 6 0 0 1 3.5 5.5" />
    </svg>
  );
}

export function TableIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M9 4v16" />
    </svg>
  );
}

export function CalendarIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function DeviceIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M10 18h4" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function ChartIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="M3 20h18" />
      <rect x="5" y="12" width="3.5" height="6" />
      <rect x="10.2" y="8" width="3.5" height="10" />
      <rect x="15.5" y="4" width="3.5" height="14" />
    </svg>
  );
}

export function InfoIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

const map: Record<string, (p: P) => React.ReactElement> = {
  clock: ClockIcon,
  users: UsersIcon,
  table: TableIcon,
  calendar: CalendarIcon,
  device: DeviceIcon,
  chart: ChartIcon,
  info: InfoIcon,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = map[name] ?? ClockIcon;
  return <Cmp className={className} />;
}
