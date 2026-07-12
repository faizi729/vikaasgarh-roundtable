import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ADMIN_ROUTES } from "@/lib/admin-routes";
import { getPanelists, getPartners, getRoundtables } from "@/lib/store";

const manageItems = [
  {
    title: "Roundtables",
    description: "Create and manage upcoming and past roundtable sessions.",
    href: ADMIN_ROUTES.roundtableEvents,
  },
  {
    title: "Panelists",
    description: "Manage mentors and panelists shown on the public site.",
    href: ADMIN_ROUTES.roundtablePanelists,
  },
  {
    title: "Partners",
    description: "Manage ecosystem partners displayed on the landing page.",
    href: ADMIN_ROUTES.roundtablePartners,
  },
  {
    title: "Sponsors",
    description: "View and manage sponsors linked to roundtable events.",
    href: ADMIN_ROUTES.roundtableSponsors,
  },
];

export default async function RoundtableOverviewPage() {
  const [partners, panelists, roundtables] = await Promise.all([
    getPartners(),
    getPanelists(),
    getRoundtables(),
  ]);

  const upcoming = roundtables.filter((event) => event.status === "upcoming").length;
  const past = roundtables.filter((event) => event.status === "past").length;
  const sponsorCount = roundtables.reduce(
    (total, event) => total + event.sponsors.length,
    0,
  );

  const overviewStats = [
    { label: "Upcoming Roundtables", value: upcoming },
    { label: "Past Roundtables", value: past },
    { label: "Panelists", value: panelists.length },
    { label: "Partners", value: partners.length },
    { label: "Event Sponsors", value: sponsorCount },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Roundtable"
        breadcrumbs={[
          { label: "Home", href: ADMIN_ROUTES.home },
          { label: "Core" },
          { label: "Roundtable" },
        ]}
        description="Overview and management for the VikaasGarh Roundtable public site."
        publicHref={ADMIN_ROUTES.publicRoundtable}
      />

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">Overview</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {overviewStats.map((stat) => (
            <article key={stat.label} className="card p-5">
              <p className="text-sm text-muted">{stat.label}</p>
              <p className="mt-2 font-heading text-3xl font-bold text-foreground">
                {stat.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-xl font-bold text-foreground">Manage</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {manageItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="card group flex h-full flex-col p-6 transition hover:border-primary/25 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary">
                  {item.title}
                </h3>
                <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  Manage
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
