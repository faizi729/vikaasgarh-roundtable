"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PublicUser } from "@/lib/auth";

type ApplicationFormProps = {
  user: PublicUser;
};

export function ApplicationForm({ user }: ApplicationFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Student");
  const [projectTitle, setProjectTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        email,
        phone,
        category,
        projectTitle,
        description,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? "Failed to submit application.");
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
    router.refresh();
  };

  if (success) {
    return (
      <div className="mt-8 rounded-2xl border border-accent-green/30 bg-accent-green/5 p-6 text-center">
        <h2 className="font-heading text-2xl font-semibold text-foreground">
          Application submitted
        </h2>
        <p className="mt-3 text-muted">
          Thank you, {user.name}. Our team will review your application and contact you
          for the next available roundtable slot.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Full Name
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          required
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Email Address
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          required
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Phone Number
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          placeholder="+91"
          required
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Category
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          required
        >
          <option>Student</option>
          <option>Startup Founder</option>
          <option>Business Owner</option>
          <option>Professional</option>
          <option>Other</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground sm:col-span-2">
        Project / Idea / Initiative Title
        <input
          type="text"
          value={projectTitle}
          onChange={(e) => setProjectTitle(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          placeholder="What are you building?"
          required
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground sm:col-span-2">
        Brief Description
        <textarea
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
          placeholder="Tell us about your current stage, goal, and what feedback you need."
          required
        />
      </label>

      {error ? (
        <p className="text-sm text-maroon sm:col-span-2">{error}</p>
      ) : null}

      <div className="sm:col-span-2 mt-2">
        <button type="submit" className="btn-primary !rounded-full" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </form>
  );
}
