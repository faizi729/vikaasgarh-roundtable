import Link from "next/link";
import type { Roundtable } from "@/lib/types";

type RoundtableCardProps = {
  roundtable: Roundtable;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export function RoundtableCard({
  roundtable,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: RoundtableCardProps) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative h-44 w-full overflow-hidden">
        <img
          src={roundtable.image}
          alt={roundtable.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground">
          {roundtable.mode}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {roundtable.title}
        </h3>
        <div className="mt-3 space-y-1 text-sm text-muted">
          <p>
            <span className="font-medium text-foreground">Date:</span>{" "}
            {roundtable.date}
          </p>
          <p>
            <span className="font-medium text-foreground">Day:</span>{" "}
            {roundtable.day}
          </p>
          <p>
            <span className="font-medium text-foreground">Time:</span>{" "}
            {roundtable.time}
          </p>
          <p>
            <span className="font-medium text-foreground">
              {roundtable.mode === "Offline" ? "Location" : "Platform"}:
            </span>{" "}
            {roundtable.mode === "Offline"
              ? roundtable.location
              : roundtable.platform}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={primaryHref} className="btn-primary !h-10 !px-4 !text-sm">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="btn-outline !h-10 !px-4 !text-sm">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
