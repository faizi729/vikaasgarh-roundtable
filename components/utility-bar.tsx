import Link from "next/link";

export function UtilityBar() {
  return (
    <div className="w-full border-b border-border bg-background-dark text-on-dark">
      <div className="vg-container flex min-h-10 flex-col items-center justify-center gap-2 py-2 sm:min-h-11 sm:flex-row sm:justify-between sm:gap-4 sm:py-2.5">
        <p className="max-w-full text-center text-[11px] font-semibold leading-snug tracking-wide text-on-dark sm:text-left sm:text-xs">
          An initiative for Chhattisgarh by{" "}
          <Link
            href="https://vigsiaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-inherit underline underline-offset-2 transition-colors hover:text-secondary"
          >
            Vigsia Global
          </Link>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold tracking-wide sm:gap-6 sm:text-xs">
          <a
            href="tel:+916264381638"
            aria-label="Call VikaasGarh"
            className="inline-flex items-center gap-1.5 text-on-dark no-underline transition-colors hover:text-secondary sm:gap-2"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-on-dark text-[10px]">
              ☎
            </span>
            <span className="whitespace-nowrap">+91 62643 81638</span>
          </a>
          <a
            href="mailto:connect@vikaasgarh.com"
            aria-label="Email VikaasGarh"
            className="hidden items-center gap-1.5 text-on-dark no-underline transition-colors hover:text-secondary min-[420px]:inline-flex sm:gap-2"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-on-dark text-[10px]">
              ✉
            </span>
            <span className="max-w-[200px] truncate sm:max-w-none">connect@vikaasgarh.com</span>
          </a>
        </div>
      </div>
    </div>
  );
}
