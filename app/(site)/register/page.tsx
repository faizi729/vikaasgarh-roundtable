import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export default function RegisterPage() {
  return (
    <main className="flex flex-1 flex-col bg-surface-muted vg-page">
      <section className="vg-container mx-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-sm sm:rounded-3xl sm:p-8 md:p-10">
        <span className="vg-badge vg-badge-light">VikaasGarh Roundtable</span>
        <h1 className="mt-6 font-heading text-3xl font-extrabold text-foreground">Create account</h1>
        <p className="mt-3 text-muted">Register to apply for VikaasGarh Roundtable sessions.</p>
        <Suspense fallback={<p className="mt-8 text-sm text-muted">Loading...</p>}>
          <AuthForm mode="register" />
        </Suspense>
        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/roundtable" className="font-medium text-primary hover:underline">
            Back to home
          </Link>
        </p>
      </section>
    </main>
  );
}
