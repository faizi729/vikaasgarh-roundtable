"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

const mainNav = [
  { href: ADMIN_ROUTES.home, label: "Home", match: (path: string) => path === ADMIN_ROUTES.home },
  {
    href: ADMIN_ROUTES.roundtableOverview,
    label: "Core",
    match: (path: string) => path.startsWith("/admin/core"),
  },
] as const;

const placeholderNav = [
  { label: "Academy" },
  { label: "Incubator" },
  { label: "Accelerator" },
] as const;

export function AdminSidebar() {
  const pathname = usePathname();
  const isCoreSection = pathname.startsWith("/admin/core");
  const [coreOpen, setCoreOpen] = useState(isCoreSection);

  useEffect(() => {
    if (isCoreSection) setCoreOpen(true);
  }, [isCoreSection]);

  return (
    <aside className="w-full border-b border-border bg-white lg:fixed lg:bottom-0 lg:left-0 lg:top-0 lg:w-64 lg:border-b-0 lg:border-r">
      <div className="px-5 py-6">
        <Link href={ADMIN_ROUTES.home} className="font-heading text-xl font-bold text-foreground">
          VikaasGarh Admin
        </Link>
        <p className="mt-1 text-xs text-muted">VikaasGarh dashboard</p>
      </div>

      <nav className="px-3 pb-4 lg:px-4">
        {mainNav.map((item) => {
          if (item.label === "Home") {
            const isActive = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/80 hover:bg-surface-muted hover:text-primary"
                }`}
              >
                Home
              </Link>
            );
          }

          const isCoreActive = item.match(pathname);

          return (
            <div key={item.label} className="mt-2">
              <button
                type="button"
                onClick={() => setCoreOpen((value) => !value)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  isCoreActive
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-surface-muted"
                }`}
                aria-expanded={coreOpen}
              >
                <span>Core</span>
                <span
                  className={`text-xs transition-transform duration-200 ${coreOpen ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </button>

              {coreOpen ? (
                <ul className="mt-1 space-y-0.5 border-l border-border pl-3">
                  <li>
                    <Link
                      href={ADMIN_ROUTES.roundtableOverview}
                      className={`block rounded-lg px-3 py-2 text-sm transition ${
                        pathname === ADMIN_ROUTES.roundtableOverview ||
                        pathname.startsWith(`${ADMIN_ROUTES.roundtableOverview}/`)
                          ? "bg-primary/10 font-medium text-primary"
                          : "text-foreground/75 hover:bg-surface-muted hover:text-primary"
                      }`}
                    >
                      Roundtable
                    </Link>
                  </li>
                </ul>
              ) : null}
            </div>
          );
        })}

        {placeholderNav.map((item) => (
          <span
            key={item.label}
            className="mt-2 block cursor-not-allowed rounded-lg px-3 py-2 text-sm font-medium text-foreground/35"
            title="Coming soon"
          >
            {item.label}
          </span>
        ))}

        <Link
          href={ADMIN_ROUTES.publicRoundtable}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block rounded-lg px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/5"
        >
          View Public Site
        </Link>
      </nav>
    </aside>
  );
}
