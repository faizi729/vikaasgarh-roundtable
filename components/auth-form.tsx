"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function AuthForm({
  mode,
}: {
  mode: "login" | "register";
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/roundtable";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const url = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const payload =
      mode === "login"
        ? { email, password }
        : { name, email, password };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? "Something went wrong. Please try again.");
      setLoading(false);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      {mode === "register" ? (
        <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
          Full Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
            placeholder="Your full name"
            required
          />
        </label>
      ) : null}

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Email Address
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          placeholder="you@example.com"
          required
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          placeholder={mode === "register" ? "At least 6 characters" : "Your password"}
          minLength={mode === "register" ? 6 : undefined}
          required
        />
      </label>

      {error ? <p className="text-sm text-maroon">{error}</p> : null}

      <button type="submit" className="btn-primary !rounded-full" disabled={loading}>
        {loading ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
      </button>

      <p className="text-sm text-muted">
        {mode === "login" ? (
          <>
            Don&apos;t have an account?{" "}
            <Link
              href={`/register?redirect=${encodeURIComponent(redirectTo)}`}
              className="font-semibold text-primary hover:underline"
            >
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
              className="font-semibold text-primary hover:underline"
            >
              Log in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
