import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type AdminBreadcrumbProps = {
  items: BreadcrumbItem[];
};

export function AdminBreadcrumb({ items }: AdminBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 ? <span className="text-muted/60">›</span> : null}
              {item.href && !isLast ? (
                <Link href={item.href} className="font-medium transition hover:text-primary">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "font-semibold text-foreground" : "font-medium"}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
