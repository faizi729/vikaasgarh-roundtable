import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { ApplicationForm } from "@/components/application-form";
import { getCurrentUser } from "@/lib/auth";

export default async function ApplicationFormPage() {
  const user = await getCurrentUser();

  return (
    <main className="flex flex-1 flex-col bg-surface-muted vg-page">
      <section className="vg-container mx-auto w-full max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:rounded-3xl sm:p-8 md:p-10">
        <span className="vg-badge vg-badge-light">VikaasGarh Roundtable</span>
        <h1 className="mt-6 font-heading text-3xl font-extrabold text-foreground">
          Application Form
        </h1>
        <p className="mt-3 text-muted">
          Fill in your details and share what you are building. Our team will review and
          contact you for the next available roundtable slot.
        </p>

        {user ? (
          <>
            <p className="mt-4 text-sm text-muted">
              Logged in as <span className="font-semibold text-foreground">{user.name}</span>
            </p>
            <ApplicationForm user={{ id: user.id, name: user.name, email: user.email }} />
          </>
        ) : (
          <div className="mt-8 rounded-2xl border border-border bg-surface-muted p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              Log in to apply
            </h2>
            <p className="mt-2 text-muted">
              You need an account before you can submit your roundtable application.
            </p>
            <Suspense fallback={<p className="mt-6 text-sm text-muted">Loading...</p>}>
              <AuthForm mode="login" />
            </Suspense>
          </div>
        )}
      </section>
    </main>
  );
}
