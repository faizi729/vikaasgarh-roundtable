"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { EventCollectionCrud } from "@/components/admin/event-collection-crud";
import {
  RoundtableEventForm,
  type RoundtableFormState,
} from "@/components/admin/roundtable-event-form";
import { AdminField, adminInputClass } from "@/components/admin/admin-field";
import { ADMIN_ROUTES } from "@/lib/admin-routes";
import { COLLECTION_CONFIGS, TAB_COLLECTION_MAP } from "@/lib/event-collection-config";
import type { EventCollectionKey, Roundtable } from "@/lib/types";

const tabs = [
  "Overview",
  "Details",
  "People",
  "Registrations",
  "Waitlist",
  "Surveys",
  "Emails",
  "Cohost",
  "Sponsors",
  "Partners",
  "Startups",
  "Media",
  "Recordings",
  "Analytics",
] as const;

type TabId = (typeof tabs)[number];

function parseDateParts(date: string) {
  const parts = date.trim().split(/\s+/);
  if (parts.length >= 2) {
    return {
      month: parts[1].slice(0, 3).toUpperCase(),
      day: parts[0],
      label: `${parts[1]} ${parts[0]}`,
    };
  }

  return { month: "---", day: "--", label: date };
}

const emptyForm: RoundtableFormState = {
  title: "",
  slug: "",
  image: "",
  date: "",
  day: "",
  time: "",
  mode: "Offline",
  location: "",
  platform: "",
  status: "upcoming",
  recordingUrl: "",
  description: "",
};

function roundtableToForm(rt: Roundtable): RoundtableFormState {
  return {
    title: rt.title,
    slug: rt.slug,
    image: rt.image,
    date: rt.date,
    day: rt.day,
    time: rt.time,
    mode: rt.mode,
    location: rt.location ?? "",
    platform: rt.platform ?? "",
    status: rt.status,
    recordingUrl: rt.recordingUrl ?? "",
    description: rt.description,
  };
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to legacy copy below.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function EventDetailAdmin({ eventId }: { eventId: string }) {
  const router = useRouter();
  const [roundtable, setRoundtable] = useState<Roundtable | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>("Overview");
  const [editingDetails, setEditingDetails] = useState(false);
  const [form, setForm] = useState<RoundtableFormState>(emptyForm);
  const [recordingUrl, setRecordingUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [savingRecording, setSavingRecording] = useState(false);
  const [addOnOpen, setAddOnOpen] = useState<EventCollectionKey | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [manualShareUrl, setManualShareUrl] = useState<string | null>(null);
  const manualShareInputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const res = await fetch(`/api/roundtables/${eventId}`);
    if (!res.ok) {
      setRoundtable(null);
      setLoading(false);
      return;
    }

    const data = (await res.json()) as Roundtable;
    setRoundtable(data);
    setForm(roundtableToForm(data));
    setRecordingUrl(data.recordingUrl ?? "");
    setLoading(false);
  }, [eventId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!manualShareUrl) return;

    const input = manualShareInputRef.current;
    if (!input) return;

    input.focus();
    input.select();
  }, [manualShareUrl]);

  const showShareCopied = () => {
    setManualShareUrl(null);
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2000);
  };

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      title: form.title,
      slug: form.slug,
      image: form.image,
      date: form.date,
      day: form.day,
      time: form.time,
      mode: form.mode,
      location: form.mode === "Offline" ? form.location : undefined,
      platform: form.mode === "Online" ? form.platform : undefined,
      status: form.status,
      recordingUrl: form.status === "past" ? form.recordingUrl : undefined,
      description: form.description,
    };

    const res = await fetch(`/api/roundtables/${eventId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const updated = (await res.json()) as Roundtable;
      setRoundtable(updated);
      setForm(roundtableToForm(updated));
      setRecordingUrl(updated.recordingUrl ?? "");
      setEditingDetails(false);
      setActiveTab("Overview");
    }

    setSaving(false);
  };

  const handleSaveRecording = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roundtable) return;

    setSavingRecording(true);

    const res = await fetch(`/api/roundtables/${eventId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...roundtable,
        recordingUrl: recordingUrl.trim() || undefined,
      }),
    });

    if (res.ok) {
      const updated = (await res.json()) as Roundtable;
      setRoundtable(updated);
      setRecordingUrl(updated.recordingUrl ?? "");
    }

    setSavingRecording(false);
  };

  const handleDelete = async () => {
    if (!confirm("Delete this roundtable event?")) return;
    await fetch(`/api/roundtables/${eventId}`, { method: "DELETE" });
    router.push(ADMIN_ROUTES.roundtableEvents);
  };

  const handleShare = () => {
    if (!roundtable) return;

    const url = `${window.location.origin}/roundtable/details/${roundtable.slug}`;
    let copied = false;

    try {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "0";
      textarea.style.left = "0";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, url.length);
      copied = document.execCommand("copy");
      document.body.removeChild(textarea);
    } catch {
      copied = false;
    }

    if (copied) {
      showShareCopied();
      return;
    }

    void copyText(url).then((success) => {
      if (success) {
        showShareCopied();
        return;
      }

      setShareCopied(false);
      setManualShareUrl(url);
    });
  };

  const openAddOnTab = (tab: TabId, collection: EventCollectionKey) => {
    setAddOnOpen(collection);
    setActiveTab(tab);
  };

  const renderCollectionTab = (tab: keyof typeof TAB_COLLECTION_MAP) => {
    const collection = TAB_COLLECTION_MAP[tab];

    return (
      <div className="mt-8 max-w-4xl">
        <EventCollectionCrud
          eventId={eventId}
          collection={collection}
          config={COLLECTION_CONFIGS[collection]}
          startInAddMode={addOnOpen === collection}
          onChanged={() => {
            setAddOnOpen(null);
            void load();
          }}
        />
      </div>
    );
  };

  if (loading) {
    return <p className="text-muted">Loading event...</p>;
  }

  if (!roundtable) {
    return (
      <div>
        <Link
          href={ADMIN_ROUTES.roundtableEvents}
          className="text-sm font-medium text-primary hover:underline"
        >
          &lt; Events
        </Link>
        <p className="mt-4 text-muted">Event not found.</p>
      </div>
    );
  }

  const dateParts = parseDateParts(roundtable.date);
  const locationLabel =
    roundtable.mode === "Offline" ? roundtable.location : roundtable.platform;
  const statusLabel = roundtable.status === "upcoming" ? "Upcoming" : "Past";
  const checkIns = roundtable.registrations.filter((entry) => entry.checkedIn).length;

  return (
    <div className="pb-10">
      <Link
        href={ADMIN_ROUTES.roundtableEvents}
        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
      >
        &lt; Events
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
        <h1 className="max-w-3xl font-heading text-2xl font-bold leading-tight text-foreground sm:text-3xl">
          {roundtable.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted">
            <span>Status:</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <span
                className={`h-2 w-2 rounded-full ${
                  roundtable.status === "upcoming" ? "bg-accent-green" : "bg-muted"
                }`}
              />
              {statusLabel}
            </span>
          </div>

          <Link
            href={`/roundtable/details/${roundtable.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
          >
            View page
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="admin-action-btn inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            aria-live="polite"
          >
            {shareCopied ? "Copied!" : "Share"}
          </button>

          {shareCopied ? (
            <span className="rounded-full bg-accent-green/15 px-3 py-1 text-xs font-semibold text-accent-green-dark">
              Link copied
            </span>
          ) : null}

          <button
            type="button"
            onClick={handleDelete}
            className="font-medium text-maroon hover:underline"
          >
            Delete
          </button>
        </div>
      </div>

      {manualShareUrl ? (
        <div className="mt-3 flex flex-col gap-2 rounded-xl border border-border bg-white p-3 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-foreground">Copy event link:</p>
          <input
            ref={manualShareInputRef}
            readOnly
            value={manualShareUrl}
            onFocus={(event) => event.currentTarget.select()}
            onClick={(event) => event.currentTarget.select()}
            className="min-w-0 flex-1 rounded-lg border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
          />
          <button
            type="button"
            onClick={() => setManualShareUrl(null)}
            className="admin-action-btn rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
          >
            Done
          </button>
        </div>
      ) : null}

      <div className="mt-1 overflow-x-auto border-b border-border">
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`border-b-2 px-1 py-3 text-sm font-medium transition ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "Overview" ? (
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-8">
            <section className="border-b border-border pb-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-border bg-white text-center">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-muted">
                      {dateParts.month}
                    </span>
                    <span className="text-xl font-bold leading-none text-foreground">
                      {dateParts.day}
                    </span>
                  </div>
                  <div>
                    <p className="font-heading text-lg font-semibold text-foreground">
                      {dateParts.label}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {roundtable.time} (GMT+5:30)
                    </p>
                    <p className="mt-1 text-sm text-muted">{roundtable.day}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingDetails(true);
                    setActiveTab("Details");
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
                >
                  Edit event details
                </button>
              </div>

              <div className="mt-6 flex gap-3">
                <div className="mt-0.5 text-muted">📍</div>
                <div>
                  <p className="font-heading font-semibold text-foreground">
                    {roundtable.mode === "Offline"
                      ? locationLabel?.split(",")[0]
                      : roundtable.mode}
                  </p>
                  <p className="mt-1 text-sm text-muted">{locationLabel}</p>
                </div>
              </div>
            </section>

            <section>
              <EventCollectionCrud
                eventId={eventId}
                collection="people"
                config={COLLECTION_CONFIGS.people}
                items={roundtable.people}
                onChanged={load}
              />
            </section>

            <section>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Upcoming emails and newsletters
                </h3>
                <button
                  type="button"
                  onClick={() => openAddOnTab("Emails", "emails")}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  + Add email
                </button>
              </div>
              {roundtable.emails.length === 0 ? (
                <div className="rounded-lg border border-border bg-surface-muted px-4 py-8 text-center text-sm text-muted">
                  No emails scheduled
                </div>
              ) : (
                <div className="space-y-3">
                  {roundtable.emails.map((email) => (
                    <div
                      key={email.id}
                      className="rounded-lg border border-border bg-white px-4 py-3"
                    >
                      <p className="font-medium text-foreground">{email.title}</p>
                      <p className="mt-1 text-sm text-muted">{email.scheduledAt}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-3 text-right">
                <button
                  type="button"
                  onClick={() => setActiveTab("Emails")}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  → View all
                </button>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-border bg-white">
              <img
                src={roundtable.image}
                alt={roundtable.title}
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-white px-3 py-4 text-center">
                <p className="font-heading text-2xl font-bold text-foreground">
                  {roundtable.registrations.length}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
                  Registrations
                </p>
              </div>
              <div className="rounded-lg border border-border bg-white px-3 py-4 text-center">
                <p className="font-heading text-2xl font-bold text-foreground">{checkIns}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
                  Check-ins
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openAddOnTab("Registrations", "registrations")}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-white px-4 py-3 text-sm font-semibold text-primary transition hover:border-primary"
            >
              <span className="text-lg leading-none">+</span>
              Add registration
            </button>

            <section>
              <EventCollectionCrud
                eventId={eventId}
                collection="discussions"
                config={COLLECTION_CONFIGS.discussions}
                items={roundtable.discussions}
                titleOverride="Latest discussions"
                onChanged={load}
              />
            </section>

            <p className="text-right text-xs text-muted">Event slug: {roundtable.slug}</p>
          </aside>
        </div>
      ) : null}

      {activeTab === "Details" ? (
        <div className="mt-8 max-w-4xl">
          <div className="card p-6">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              {editingDetails ? "Edit Event Details" : "Event Details"}
            </h2>
            {!editingDetails ? (
              <div className="mt-6 space-y-4">
                <p className="text-muted">{roundtable.description}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <p>
                    <span className="font-semibold text-foreground">Date:</span> {roundtable.date}
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Day:</span> {roundtable.day}
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Time:</span> {roundtable.time}
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Mode:</span> {roundtable.mode}
                  </p>
                  <p className="sm:col-span-2">
                    <span className="font-semibold text-foreground">
                      {roundtable.mode === "Offline" ? "Location" : "Platform"}:
                    </span>{" "}
                    {locationLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingDetails(true)}
                  className="btn-primary !rounded-full"
                >
                  Edit event details
                </button>
              </div>
            ) : (
              <div className="mt-6">
                <RoundtableEventForm
                  form={form}
                  setForm={setForm}
                  onSubmit={handleSaveDetails}
                  onCancel={() => {
                    setEditingDetails(false);
                    setForm(roundtableToForm(roundtable));
                  }}
                  saving={saving}
                  editing
                />
              </div>
            )}
          </div>
        </div>
      ) : null}

      {activeTab === "People" ? renderCollectionTab("People") : null}
      {activeTab === "Registrations" ? renderCollectionTab("Registrations") : null}
      {activeTab === "Waitlist" ? renderCollectionTab("Waitlist") : null}
      {activeTab === "Surveys" ? renderCollectionTab("Surveys") : null}
      {activeTab === "Emails" ? renderCollectionTab("Emails") : null}
      {activeTab === "Cohost" ? renderCollectionTab("Cohost") : null}
      {activeTab === "Sponsors" ? renderCollectionTab("Sponsors") : null}
      {activeTab === "Partners" ? renderCollectionTab("Partners") : null}
      {activeTab === "Startups" ? renderCollectionTab("Startups") : null}
      {activeTab === "Media" ? renderCollectionTab("Media") : null}

      {activeTab === "Recordings" ? (
        <div className="mt-8 max-w-3xl">
          <h3 className="font-heading text-lg font-semibold text-foreground">Recordings</h3>
          <form onSubmit={handleSaveRecording} className="card mt-4 space-y-4 p-6">
            <AdminField label="Recording URL">
              <input
                className={adminInputClass}
                type="url"
                value={recordingUrl}
                onChange={(e) => setRecordingUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
              />
            </AdminField>
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                className="btn-primary !rounded-full"
                disabled={savingRecording}
              >
                {savingRecording ? "Saving..." : "Save recording"}
              </button>
              {roundtable.recordingUrl ? (
                <a
                  href={roundtable.recordingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary"
                >
                  Open recording
                </a>
              ) : null}
            </div>
          </form>
        </div>
      ) : null}

      {activeTab === "Analytics" ? (
        <div className="mt-8 max-w-4xl">
          <h3 className="font-heading text-lg font-semibold text-foreground">Analytics</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Registrations", value: roundtable.registrations.length },
              { label: "Check-ins", value: checkIns },
              { label: "Waitlist", value: roundtable.waitlist.length },
              { label: "People", value: roundtable.people.length },
              { label: "Cohosts", value: roundtable.cohosts.length },
              { label: "Discussions", value: roundtable.discussions.length },
              { label: "Sponsors", value: roundtable.sponsors.length },
              { label: "Partners", value: roundtable.eventPartners.length },
              { label: "Startups", value: roundtable.startups.length },
            ].map((stat) => (
              <div key={stat.label} className="card p-5 text-center">
                <p className="font-heading text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
