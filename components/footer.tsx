import Link from "next/link";

const BASE_QUICK_LINKS = [
  { label: "Home", href: "/roundtable#home" },
  { label: "About", href: "/roundtable#about" },
  { label: "Partners", href: "/roundtable#partners" },
  { label: "FAQ", href: "/roundtable#faq" },
  { label: "Contact", href: "/roundtable#contact" },
];

type FooterProps = {
  showRoundtables?: boolean;
};

export function Footer({ showRoundtables = false }: FooterProps) {
  const quickLinks = showRoundtables
    ? [
        ...BASE_QUICK_LINKS.slice(0, 3),
        { label: "Events", href: "/roundtable#events" },
        ...BASE_QUICK_LINKS.slice(3),
      ]
    : BASE_QUICK_LINKS;

  return (
    <footer className="bg-background-dark text-on-dark">
      <div className="vg-container grid gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-2 lg:gap-10 xl:grid-cols-[1.2fr_1fr_1fr] xl:gap-14 xl:py-[88px]">
        <div>
          <Link href="/roundtable" className="font-heading text-2xl font-bold text-on-dark">
            VikaasGarh
          </Link>
          <p className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-secondary">
            Roundtable
          </p>
          <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-on-dark-muted">
            A focused platform for students, founders, professionals, and business
            leaders to pitch, learn, and grow with expert guidance.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl font-bold text-on-dark">Quick Links</h3>
          <span className="mt-3 block h-0.5 w-10 bg-secondary" />
          <ul className="mt-6 space-y-3.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-on-dark-muted transition hover:text-on-dark"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 xl:col-span-1">
          <h3 className="font-heading text-xl font-bold text-on-dark">
            Join The Next Roundtable
          </h3>
          <span className="mt-3 block h-0.5 w-10 bg-secondary" />
          <p className="mt-6 text-sm font-medium leading-relaxed text-on-dark-muted">
            Applications are open for upcoming sessions in Chhattisgarh startup
            and business ecosystem tracks.
          </p>
          <Link href="/roundtable/application-form" className="btn-primary-on-dark mt-6 inline-flex !text-sm">
            Apply Now
          </Link>
        </div>
      </div>

      <div className="border-t border-border-dark">
        <div className="vg-container flex flex-col items-center justify-between gap-3 py-6 text-center text-sm font-medium text-on-dark-muted sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} VikaasGarh Roundtable. All rights reserved.</p>
          <p>Built for Chhattisgarh startup and innovation ecosystem.</p>
        </div>
      </div>
    </footer>
  );
}
