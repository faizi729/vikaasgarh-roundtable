import type { Panelist } from "@/lib/types";

type PanelistCardProps = {
  panelist: Panelist;
};

function PanelistAvatar({
  panelist,
  initials,
  className = "",
}: {
  panelist: Panelist;
  initials: string;
  className?: string;
}) {
  if (panelist.photo) {
    return (
      <img
        src={panelist.photo}
        alt={panelist.fullName}
        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-primary/10 font-heading font-bold text-primary ${className}`}
    >
      {initials}
    </div>
  );
}

export function PanelistCard({ panelist }: PanelistCardProps) {
  const initials = panelist.fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:border-primary/20 sm:hover:-translate-y-1 sm:hover:shadow-md">
      {/* Mobile: horizontal card */}
      <div className="flex gap-4 p-4 sm:hidden">
        <div className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-xl bg-surface-muted">
          <PanelistAvatar panelist={panelist} initials={initials} className="text-2xl" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-base font-bold leading-snug text-foreground">
            {panelist.fullName}
          </h3>
          <p className="mt-1 text-sm font-semibold text-primary">{panelist.designation}</p>
          <p className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {panelist.organization}
          </p>
          {panelist.profileIcons.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {panelist.profileIcons.map((icon) => (
                <a
                  key={`${panelist.id}-${icon.platform}-mobile`}
                  href={icon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-foreground transition hover:border-primary hover:bg-primary hover:text-on-dark"
                >
                  {icon.platform}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Tablet & desktop: portrait card */}
      <div className="hidden h-full flex-col sm:flex">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted lg:aspect-[5/4]">
          <PanelistAvatar panelist={panelist} initials={initials} className="text-3xl lg:text-4xl" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-primary/60 to-transparent" />
        </div>

        <div className="flex flex-1 flex-col p-4 lg:p-5">
          <h3 className="font-heading text-lg font-bold leading-snug text-foreground lg:text-xl">
            {panelist.fullName}
          </h3>
          <p className="mt-1 text-sm font-semibold text-primary">{panelist.designation}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">{panelist.organization}</p>

          {panelist.profileIcons.length > 0 ? (
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {panelist.profileIcons.map((icon) => (
                <a
                  key={`${panelist.id}-${icon.platform}`}
                  href={icon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-foreground transition hover:border-primary hover:bg-primary hover:text-on-dark lg:px-3 lg:text-[11px]"
                >
                  {icon.platform}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
