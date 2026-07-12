import Link from "next/link";

type LogoProps = {
  className?: string;
  onClick?: () => void;
};

export function Logo({ className = "", onClick }: LogoProps) {
  return (
    <Link
      href="/roundtable"
      onClick={onClick}
      className={`group flex min-w-0 items-center gap-2 sm:gap-2.5 ${className}`}
      aria-label="VikaasGarh Roundtable — Home"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary transition-transform duration-300 group-hover:scale-105 lg:h-11 lg:w-11 xl:h-12 xl:w-12 xl:rounded-2xl">
        <span className="font-heading text-base font-extrabold text-secondary xl:text-lg">V</span>
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="truncate font-heading text-sm font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-[1.05rem] sm:whitespace-normal xl:text-lg">
          VikaasGarh
        </span>
        <span className="mt-0.5 hidden font-body text-[0.65rem] font-bold uppercase tracking-[0.18em] text-secondary min-[380px]:block xl:text-[0.7rem]">
          Roundtable
        </span>
      </span>
    </Link>
  );
}
