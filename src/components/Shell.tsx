"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand, counts, nav, footerNote } from "@/data/demo";
import { NavIcon } from "./Icons";

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const current = pathname.replace(/\/$/, "") || "/";

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <span />
          </div>
          <div>
            <div className="brand-name">Shift</div>
            <div className="brand-sub">Attendance</div>
          </div>
        </div>

        <div className="nav-label">Workspace</div>
        <nav>
          {nav.slice(0, 6).map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <NavIcon name={item.icon} className="nav-icon" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-label" style={{ marginTop: 16 }}>
          Demo
        </div>
        {nav.slice(6).map((item) => {
          const active = current === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <NavIcon name={item.icon} className="nav-icon" />
              {item.label}
            </Link>
          );
        })}

        <div className="sidebar-foot">
          <strong>{brand.tenant}</strong>
          <br />
          {brand.tenantMeta}
          <br />
          <span style={{ color: "#455a51" }}>
            {counts.clockedIn} of {counts.headcount} clocked in
          </span>
        </div>
      </aside>

      <div className="main">
        <div className="prototype-strip">
          <b>Prototype</b>
          <span>
            Front-end concept of the attendance product. No terminals, no database, no login. Every
            name, shift and hour is invented.
          </span>
        </div>

        <div className="topbar">
          <div className="tenant">
            <div className="tenant-mark">KL</div>
            <div>
              <div className="tenant-name">{brand.tenant}</div>
              <div className="tenant-meta">{brand.tenantMeta}</div>
            </div>
          </div>

          <div className="topbar-right">
            <span className="chip">Tue 29 Dec · 08:12</span>
            <span className="chip">
              {counts.terminalsOffline > 0
                ? `${counts.terminalsOffline} terminal offline`
                : "All terminals synced"}
            </span>
            <div className="avatar">AN</div>
          </div>
        </div>

        <div className="content">{children}</div>

        <div className="page-foot">{footerNote}</div>
      </div>
    </div>
  );
}
