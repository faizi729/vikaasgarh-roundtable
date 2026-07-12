"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthMenu, MobileAuthMenu } from "@/components/auth-menu";
import { Logo } from "./logo";
import type { PublicUser } from "@/lib/auth";

const BASE_NAV_LINKS = [
  { label: "Home", href: "/roundtable#home", id: "home" },
  { label: "About", href: "/roundtable#about", id: "about" },
  { label: "Partners", href: "/roundtable#partners", id: "partners" },
  { label: "Panelists", href: "/roundtable#panelists", id: "panelists" },
  { label: "FAQ", href: "/roundtable#faq", id: "faq" },
  { label: "Contact", href: "/roundtable#contact", id: "contact" },
] as const;

const EVENTS_NAV_LINK = {
  label: "Events",
  href: "/roundtable#events",
  id: "events",
} as const;

type NavbarProps = {
  showRoundtables?: boolean;
  user?: PublicUser | null;
};

export function Navbar({ showRoundtables = false, user = null }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = useMemo(() => {
    if (!showRoundtables) return [...BASE_NAV_LINKS];

    return [
      ...BASE_NAV_LINKS.slice(0, 3),
      EVENTS_NAV_LINK,
      ...BASE_NAV_LINKS.slice(3),
    ];
  }, [showRoundtables]);

  const sectionIds = useMemo(
    () => navLinks.map((link) => link.id),
    [navLinks],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/roundtable") {
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.55],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname, sectionIds]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const handleNavClick = (href: string) => {
    closeMobile();
    const hash = href.split("#")[1];
    if (hash) setActiveSection(hash);
  };

  return (
    <header
      id="site-header"
      className={`sticky top-0 z-50 w-full border-b border-border bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div
        className="vg-container flex h-16 items-center justify-between gap-2 sm:h-[4.5rem] lg:gap-3 xl:gap-8"
        aria-label="Main navigation"
      >
        <Logo onClick={closeMobile} className="min-w-0 shrink lg:max-w-[168px] xl:max-w-none" />

        <nav className="hidden min-w-0 flex-1 justify-center lg:flex">
          <ul className="flex max-w-full flex-wrap items-center justify-center gap-1 lg:gap-1.5 xl:gap-2">
            {navLinks.map((link) => {
              const hash = link.href.split("#")[1] ?? "";
              const isActive =
                pathname === "/roundtable"
                  ? activeSection === hash || activeSection === link.id
                  : false;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`inline-flex h-8 items-center justify-center rounded-full border px-2.5 font-body text-xs font-semibold transition-colors duration-200 lg:px-2.5 xl:h-9 xl:px-3.5 xl:text-sm ${
                      isActive
                        ? "border-primary bg-primary text-on-dark"
                        : "border-transparent text-foreground hover:border-primary"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2 xl:gap-3">
          <AuthMenu user={user} compact />

          <Link
            href="/roundtable/application-form"
            className="btn-primary hidden !h-9 !px-3 !text-xs lg:inline-flex xl:!h-10 xl:!px-4 xl:!text-sm"
          >
            Apply
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-primary hover:bg-surface-muted lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <span className="sr-only">{mobileOpen ? "Close" : "Menu"}</span>
            <span className="flex w-5 flex-col items-center justify-center gap-1.5">
              <span
                className={`block h-0.5 w-5 rounded-full bg-foreground transition-all duration-300 ${
                  mobileOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-foreground transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-foreground transition-all duration-300 ${
                  mobileOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain border-t border-border bg-white lg:hidden sm:top-[4.5rem]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="vg-container vg-safe-bottom py-4">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const hash = link.href.split("#")[1] ?? "";
                const isActive =
                  pathname === "/roundtable"
                    ? activeSection === hash || activeSection === link.id
                    : false;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`flex min-h-11 items-center rounded-full px-4 py-3 font-body text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-primary text-on-dark"
                          : "text-foreground hover:bg-surface-muted"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/roundtable/application-form"
              onClick={closeMobile}
              className="btn-primary mt-4 flex w-full justify-center !text-sm"
            >
              Apply Now
            </Link>

            <MobileAuthMenu user={user} onNavigate={closeMobile} />
          </div>
        </div>
      ) : null}
    </header>
  );
}
