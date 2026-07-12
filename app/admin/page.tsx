import Link from "next/link";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

export default function AdminHomePage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-foreground">Home</h1>
      <p className="mt-2 text-muted">
        Welcome to the VikaasGarh admin dashboard. Use the sidebar to manage site
        content.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href={ADMIN_ROUTES.roundtableOverview}
          className="card p-6 transition hover:border-primary/25 hover:shadow-md"
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
            Core
          </p>
          <h2 className="mt-2 font-heading text-xl font-semibold text-foreground">
            Roundtable
          </h2>
          <p className="mt-2 text-sm text-muted">
            Manage roundtables, panelists, partners, and sponsors.
          </p>
        </Link>

        <article className="card p-6 opacity-70">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            Coming Soon
          </p>
          <h2 className="mt-2 font-heading text-xl font-semibold text-foreground">
            Academy, Incubator, Accelerator
          </h2>
          <p className="mt-2 text-sm text-muted">
            Additional VikaasGarh modules will appear here.
          </p>
        </article>
      </div>
    </div>
  );
}
