import Link from "next/link";
import { parseDateParts } from "@/lib/roundtable-date";
import type { Roundtable } from "@/lib/types";

type EventRowCardProps = {
  roundtable: Roundtable;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export function EventRowCard({
  roundtable,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: EventRowCardProps) {
  const dateParts = parseDateParts(roundtable.date);

  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-border bg-white p-4 transition-all duration-300 hover:border-primary/25 hover:shadow-md sm:p-5 xl:flex-row xl:items-center">
      <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center sm:gap-4">
        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-border bg-surface-muted text-center sm:h-16 sm:w-16">
          <span className="text-[10px] font-bold uppercase tracking-wide text-muted">
            {dateParts.month}
          </span>
          <span className="text-xl font-extrabold leading-none text-foreground sm:text-2xl">
            {dateParts.day}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide sm:px-3 sm:text-xs ${
                roundtable.status === "upcoming"
                  ? "bg-secondary/20 text-primary"
                  : "bg-surface-muted text-muted"
              }`}
            >
              {roundtable.status}
            </span>
          </div>
          <h3 className="mt-2 font-heading text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:mt-1 sm:text-lg lg:text-base xl:text-xl">
            {roundtable.title}
          </h3>
          <div className="mt-2 flex flex-col gap-1 text-sm text-muted lg:flex-row lg:flex-wrap lg:gap-x-3 lg:gap-y-1 xl:gap-x-4">
            <span>{roundtable.day}</span>
            <span>{roundtable.time}</span>
            <span>{roundtable.mode}</span>
            <span className="break-words">
              {roundtable.mode === "Offline"
                ? roundtable.location
                : roundtable.platform}
            </span>
          </div>
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-2 xl:max-w-[220px] xl:grid-cols-1">
        <Link href={primaryHref} className="btn-primary flex !h-11 w-full justify-center !px-4 !text-sm">
          {primaryLabel}
        </Link>
        <Link href={secondaryHref} className="btn-outline flex !h-11 w-full justify-center !px-4 !text-sm">
          {secondaryLabel}
        </Link>
      </div>
    </article>
  );
}
