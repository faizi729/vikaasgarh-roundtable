"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ADMIN_ROUTES, roundtableEventPath } from "@/lib/admin-routes";
import type { EventSponsor, Roundtable } from "@/lib/types";

type SponsorRow = EventSponsor & {
  eventId: string;
  eventTitle: string;
};

export function SponsorsAdmin() {
  const [roundtables, setRoundtables] = useState<Roundtable[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const res = await fetch("/api/roundtables");
    setRoundtables(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const sponsors = useMemo(() => {
    return roundtables.flatMap((event) =>
      event.sponsors.map((sponsor) => ({
        ...sponsor,
        eventId: event.id,
        eventTitle: event.title,
      })),
    );
  }, [roundtables]);

  return (
    <div>
      <AdminPageHeader
        title="Sponsors"
        breadcrumbs={[
          { label: "Home", href: ADMIN_ROUTES.home },
          { label: "Core" },
          { label: "Roundtable", href: ADMIN_ROUTES.roundtableOverview },
          { label: "Sponsors" },
        ]}
        description="Sponsors are managed inside each roundtable event. Open an event to add or edit sponsors."
        publicHref={ADMIN_ROUTES.publicRoundtable}
      />

      <div className="mt-8">
        {loading ? (
          <p className="text-muted">Loading sponsors...</p>
        ) : sponsors.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="font-heading text-lg font-semibold text-foreground">
              No sponsors yet
            </p>
            <p className="mt-2 text-sm text-muted">
              Open a roundtable event and use the Sponsors tab to add sponsors.
            </p>
            <Link
              href={ADMIN_ROUTES.roundtableEvents}
              className="btn-primary mt-4 inline-flex !rounded-full"
            >
              Go to Roundtables
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {sponsors.map((sponsor) => (
              <SponsorRowCard key={`${sponsor.eventId}-${sponsor.id}`} sponsor={sponsor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SponsorRowCard({ sponsor }: { sponsor: SponsorRow }) {
  return (
    <article className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-4">
        {sponsor.logo ? (
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="h-12 w-12 rounded-lg object-contain"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 font-heading text-sm font-bold text-primary">
            {sponsor.name.slice(0, 2).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="font-heading font-semibold text-foreground">{sponsor.name}</p>
          <p className="text-sm text-muted">
            {sponsor.tier ? `${sponsor.tier} · ` : ""}
            {sponsor.eventTitle}
          </p>
        </div>
      </div>

      <Link
        href={roundtableEventPath(sponsor.eventId)}
        className="inline-flex shrink-0 items-center rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
      >
        Manage Event →
      </Link>
    </article>
  );
}
