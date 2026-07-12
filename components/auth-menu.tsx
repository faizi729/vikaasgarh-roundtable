"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PublicUser } from "@/lib/auth";

type AuthMenuProps = {
  user: PublicUser | null;
  compact?: boolean;
};

export function AuthMenu({ user, compact = false }: AuthMenuProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
    router.push("/roundtable");
  };

  if (!user) {
    return (
      <div className="hidden items-center gap-1.5 lg:flex xl:gap-2">
        <Link
          href="/login"
          className={`rounded-full border border-border font-semibold text-foreground transition hover:border-primary hover:text-primary ${
            compact
              ? "px-2.5 py-1.5 text-xs xl:px-4 xl:py-2 xl:text-sm"
              : "px-4 py-2 text-sm"
          }`}
        >
          Log in
        </Link>
        <Link
          href="/register"
          className={`btn-primary ${
            compact
              ? "!hidden xl:!inline-flex !h-9 !px-3 !text-xs"
              : "!h-10 !px-4 !text-sm"
          }`}
        >
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-2 lg:flex xl:gap-3">
      <span
        className={`max-w-[100px] truncate font-medium text-foreground/80 xl:max-w-[140px] ${
          compact ? "text-xs xl:text-sm" : "text-sm"
        }`}
      >
        {user.name}
      </span>
      <button
        type="button"
        onClick={handleLogout}
        className={`rounded-full border border-border font-semibold text-foreground transition hover:border-primary hover:text-primary ${
          compact
            ? "px-2.5 py-1.5 text-xs xl:px-4 xl:py-2 xl:text-sm"
            : "px-4 py-2 text-sm"
        }`}
      >
        Log out
      </button>
    </div>
  );
}

export function MobileAuthMenu({
  user,
  onNavigate,
}: {
  user: PublicUser | null;
  onNavigate: () => void;
}) {
  const router = useRouter();

  const handleLogout = async () => {
    onNavigate();
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
    router.push("/roundtable");
  };

  if (!user) {
    return (
      <div className="mt-4 grid gap-2">
        <Link
          href="/login"
          onClick={onNavigate}
          className="flex w-full items-center justify-center rounded-full border border-border px-5 py-3 font-heading text-sm font-semibold text-foreground"
        >
          Log in
        </Link>
        <Link
          href="/register"
          onClick={onNavigate}
          className="btn-primary flex w-full justify-center !text-sm"
        >
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-2 border-t border-border/60 pt-4">
      <p className="px-4 text-sm text-muted">
        Signed in as <span className="font-semibold text-foreground">{user.name}</span>
      </p>
      <button
        type="button"
        onClick={handleLogout}
        className="flex w-full items-center justify-center rounded-full border border-border px-5 py-3 font-heading text-sm font-semibold text-foreground"
      >
        Log out
      </button>
    </div>
  );
}
