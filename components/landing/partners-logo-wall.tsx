import Link from "next/link";
import type { Partner } from "@/lib/types";

type PartnersLogoWallProps = {
  partners: Partner[];
};

export function PartnersLogoWall({ partners }: PartnersLogoWallProps) {
  if (partners.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
      {partners.map((partner) => (
        <Link
          key={partner.id}
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[96px] flex-col items-center justify-center rounded-2xl border border-border bg-white px-3 py-5 transition-all duration-300 sm:min-h-[110px] sm:px-4 sm:py-6 max-sm:active:scale-[0.98] sm:hover:-translate-y-0.5 sm:hover:border-primary/30 sm:hover:shadow-md"
        >
          {partner.logo ? (
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-12 max-w-[140px] object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 font-heading text-lg font-bold text-primary">
              {partner.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <p className="mt-3 text-center text-xs font-semibold text-muted transition-colors group-hover:text-foreground">
            {partner.name}
          </p>
        </Link>
      ))}
    </div>
  );
}
