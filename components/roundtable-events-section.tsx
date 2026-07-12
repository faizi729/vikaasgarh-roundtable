import Link from "next/link";
import { EventRowCard } from "@/components/landing/event-row-card";
import { RoundtableCard } from "@/components/roundtable-card";
import type { Roundtable } from "@/lib/types";

type RoundtableEventsGridProps = {
  events: Roundtable[];
  layout?: "grid" | "list";
};

export function RoundtableEventsGrid({
  events,
  layout = "grid",
}: RoundtableEventsGridProps) {
  if (events.length === 0) {
    return null;
  }

  if (layout === "list") {
    return (
      <div className="space-y-4">
        {events.map((roundtable) => (
          <EventRowCard
            key={roundtable.slug}
            roundtable={roundtable}
            primaryLabel={
              roundtable.status === "upcoming" ? "Apply Now" : "Watch Recording"
            }
            primaryHref={
              roundtable.status === "upcoming"
                ? "/roundtable/application-form"
                : roundtable.recordingUrl ??
                  `/roundtable/details/${roundtable.slug}`
            }
            secondaryLabel="View Details"
            secondaryHref={`/roundtable/details/${roundtable.slug}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {events.map((roundtable) => (
        <RoundtableCard
          key={roundtable.slug}
          roundtable={roundtable}
          primaryLabel={
            roundtable.status === "upcoming" ? "Apply Now" : "Watch Recording"
          }
          primaryHref={
            roundtable.status === "upcoming"
              ? "/roundtable/application-form"
              : roundtable.recordingUrl ??
                `/roundtable/details/${roundtable.slug}`
          }
          secondaryLabel="View Details"
          secondaryHref={`/roundtable/details/${roundtable.slug}`}
        />
      ))}
    </div>
  );
}

type RoundtableEventsSectionProps = {
  title: string;
  description: string;
  events: Roundtable[];
  viewAllHref?: string;
  className?: string;
  layout?: "grid" | "list";
  limit?: number;
};

export function RoundtableEventsSection({
  title,
  description,
  events,
  viewAllHref,
  className = "bg-white",
  layout = "list",
  limit = 3,
}: RoundtableEventsSectionProps) {
  if (events.length === 0) {
    return null;
  }

  const visibleEvents = events.slice(0, limit);

  return (
    <section className={`vg-section ${className}`}>
      <div className="vg-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="min-w-0 max-w-2xl flex-1">
            <span className="vg-badge vg-badge-light">Roundtable Events</span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold text-foreground sm:mt-6 sm:text-3xl lg:text-3xl xl:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">{description}</p>
          </div>
          {viewAllHref ? (
            <Link
              href={viewAllHref}
              className="btn-outline !h-10 w-full shrink-0 self-start sm:w-auto sm:self-auto"
            >
              View all
            </Link>
          ) : null}
        </div>

        <div className="mt-8">
          <RoundtableEventsGrid events={visibleEvents} layout={layout} />
        </div>
      </div>
    </section>
  );
}
