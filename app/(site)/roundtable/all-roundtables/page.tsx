import Link from "next/link";
import { redirect } from "next/navigation";
import { RoundtableEventsGrid } from "@/components/roundtable-events-section";
import {
  getPublicRoundtables,
  getRoundtablesByStatus,
  type RoundtableStatus,
} from "@/lib/roundtables-data";

type Props = {
  searchParams: Promise<{ status?: string }>;
};

function getStatusLabel(status?: string): "all" | RoundtableStatus {
  if (status === "upcoming" || status === "past") {
    return status;
  }
  return "all";
}

export default async function AllRoundtablesPage({ searchParams }: Props) {
  const params = await searchParams;
  const status = getStatusLabel(params.status);

  const [allEvents, upcomingEvents, pastEvents] = await Promise.all([
    getPublicRoundtables(),
    getRoundtablesByStatus("upcoming"),
    getRoundtablesByStatus("past"),
  ]);

  const items =
    status === "all" ? allEvents : await getRoundtablesByStatus(status);

  if (allEvents.length === 0) {
    redirect("/roundtable");
  }

  return (
    <main className="flex flex-1 flex-col bg-surface-muted vg-page">
      <div className="vg-container">
        <span className="vg-badge vg-badge-light">Roundtables</span>
        <h1 className="mt-4 font-heading text-2xl font-extrabold text-foreground sm:mt-6 sm:text-3xl md:text-4xl">
          All Roundtables
        </h1>
        <p className="mt-3 text-sm text-muted sm:text-base">
          Browse all sessions or filter by upcoming and past roundtables.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
          <Link
            href="/roundtable/all-roundtables"
            className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
              status === "all"
                ? "bg-primary text-white"
                : "border border-border bg-white text-foreground hover:border-primary/40"
            }`}
          >
            All
          </Link>
          {upcomingEvents.length > 0 ? (
            <Link
              href="/roundtable/all-roundtables?status=upcoming"
              className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
                status === "upcoming"
                  ? "bg-primary text-white"
                  : "border border-border bg-white text-foreground hover:border-primary/40"
              }`}
            >
              Upcoming
            </Link>
          ) : null}
          {pastEvents.length > 0 ? (
            <Link
              href="/roundtable/all-roundtables?status=past"
              className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
                status === "past"
                  ? "bg-primary text-white"
                  : "border border-border bg-white text-foreground hover:border-primary/40"
              }`}
            >
              Past
            </Link>
          ) : null}
        </div>

        <div className="mt-8">
          <RoundtableEventsGrid events={items} layout="list" />
        </div>
      </div>
    </main>
  );
}
