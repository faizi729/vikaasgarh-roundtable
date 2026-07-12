import Link from "next/link";
import { AdminBreadcrumb, type BreadcrumbItem } from "@/components/admin/admin-breadcrumb";

type AdminPageHeaderProps = {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  description?: string;
  publicHref?: string;
  publicLabel?: string;
  actions?: React.ReactNode;
};

export function AdminPageHeader({
  title,
  breadcrumbs,
  description,
  publicHref,
  publicLabel = "View Public Page",
  actions,
}: AdminPageHeaderProps) {
  return (
    <div className="border-b border-border pb-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <AdminBreadcrumb items={breadcrumbs} />
          <h1 className="mt-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            {title}
          </h1>
          {description ? <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p> : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          {publicHref ? (
            <Link
              href={publicHref}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-action-btn rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-primary hover:border-primary hover:bg-primary/5"
            >
              {publicLabel}
            </Link>
          ) : null}
          {actions}
        </div>
      </div>
    </div>
  );
}
