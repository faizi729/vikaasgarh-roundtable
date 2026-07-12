"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { adminInputClass } from "@/components/admin/admin-field";
import {
  RoundtableEventForm,
  type RoundtableFormState,
} from "@/components/admin/roundtable-event-form";
import { ADMIN_ROUTES, roundtableEventPath } from "@/lib/admin-routes";
import { copyText, copyTextSync } from "@/lib/copy-text";
import {
  getPublishStatusLabel,
  getRoundtablePublicPath,
  getRoundtablePublishStatus,
} from "@/lib/roundtable-publish";
import type { Roundtable, RoundtablePublishStatus, RoundtableStatus } from "@/lib/types";

type FilterStatus = RoundtableStatus;
type PublishFilter = "all" | RoundtablePublishStatus;

const publishFilterOptions: { value: PublishFilter; label: string }[] = [
  { value: "all", label: "All visibility" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
  { value: "unpublished", label: "Unpublished" },
];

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

function CardAction({
  children,
  onClick,
  href,
  target,
  danger,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  danger?: boolean;
}) {
  const className = `admin-action-btn rounded-full border px-3 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 sm:text-sm ${
    danger
      ? "border-maroon/30 text-maroon hover:bg-maroon/5"
      : "border-border bg-white text-foreground hover:border-primary hover:text-primary"
  }`;

  if (href) {
    return (
      <Link href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-2 text-sm sm:grid-cols-[104px_minmax(0,1fr)]">
      <span className="font-medium text-foreground">{label}</span>
      <span className="text-muted">{value}</span>
    </div>
  );
}

function RoundtableAdminCard({
  roundtable,
  scheduleStatus,
  onDelete,
  onDuplicate,
  onPublishStatusChange,
  onReload,
}: {
  roundtable: Roundtable;
  scheduleStatus: RoundtableStatus;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => Promise<void>;
  onPublishStatusChange: (
    roundtable: Roundtable,
    publishStatus: RoundtablePublishStatus,
  ) => Promise<void>;
  onReload: () => Promise<void>;
}) {
  const [copied, setCopied] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);

  const locationLabel =
    roundtable.mode === "Offline"
      ? roundtable.location || "Not set"
      : roundtable.platform || "Not set";
  const locationFieldLabel = roundtable.mode === "Offline" ? "Location" : "Platform";
  const publishStatus = getRoundtablePublishStatus(roundtable);
  const publishLabel = getPublishStatusLabel(publishStatus);
  const isPublished = publishStatus === "published";
  const isUpcoming = scheduleStatus === "upcoming";
  const publicPath = getRoundtablePublicPath(roundtable.slug, !isPublished);
  const publicUrl =
    typeof window === "undefined" ? publicPath : `${window.location.origin}${publicPath}`;

  const handleCopyLink = () => {
    const copiedOk = copyTextSync(publicUrl);
    if (copiedOk) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      return;
    }

    void copyText(publicUrl).then((success) => {
      if (success) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    });
  };

  const runAction = async (key: string, action: () => Promise<void>) => {
    setBusyAction(key);
    try {
      await action();
      await onReload();
    } finally {
      setBusyAction(null);
    }
  };

  const actionButtons = (
    <div className="mt-5 flex flex-wrap gap-2">
      <CardAction href={roundtableEventPath(roundtable.id)}>Manage</CardAction>
      <CardAction href={publicPath} target="_blank">
        {isPublished ? "View Public Page" : "Preview"}
      </CardAction>
      <CardAction onClick={handleCopyLink}>{copied ? "Copied!" : "Copy Link"}</CardAction>
      <CardAction
        onClick={() => {
          void runAction("duplicate", () => onDuplicate(roundtable.id));
        }}
      >
        {busyAction === "duplicate" ? "Duplicating..." : "Duplicate"}
      </CardAction>
      {isPublished ? (
        <CardAction
          onClick={() => {
            if (!confirm("Unpublish this roundtable? It will be hidden from the public site.")) {
              return;
            }
            void runAction("unpublish", () =>
              onPublishStatusChange(roundtable, "unpublished"),
            );
          }}
        >
          {busyAction === "unpublish" ? "Unpublishing..." : "Unpublish"}
        </CardAction>
      ) : null}
      <CardAction danger onClick={() => onDelete(roundtable.id)}>
        Delete
      </CardAction>
    </div>
  );

  const cardImage = (
    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface-muted lg:aspect-auto lg:w-52 xl:w-56">
      <img src={roundtable.image} alt={roundtable.title} className="h-full w-full object-cover" />
    </div>
  );

  if (isUpcoming) {
    return (
      <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:border-primary/20 hover:shadow-md">
        <div className="flex flex-col lg:flex-row">
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <h3 className="font-heading text-xl font-bold leading-snug text-foreground">
              {roundtable.title}
            </h3>

            <div className="mt-4 space-y-2">
              <MetaRow label="Date" value={roundtable.date} />
              <MetaRow label="Day" value={roundtable.day} />
              <MetaRow label="Time" value={roundtable.time} />
              <MetaRow label="Mode" value={roundtable.mode} />
              <MetaRow label={locationFieldLabel} value={locationLabel} />
              <MetaRow label="Publish status" value={publishLabel} />
            </div>

            {actionButtons}
          </div>

          {cardImage}
        </div>
      </article>
    );
  }

  const totalApplications = roundtable.registrations.length;
  const participantsAttended = roundtable.registrations.filter((entry) => entry.checkedIn).length;
  const recordingStatus = roundtable.recordingUrl?.trim() ? "Available" : "Not uploaded";
  const dateTimeLabel = `${roundtable.date} · ${roundtable.day} · ${roundtable.time}`;

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:border-primary/20 hover:shadow-md">
      <div className="flex flex-col lg:flex-row">
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-heading text-xl font-bold leading-snug text-foreground">
            {roundtable.title}
          </h3>

          <div className="mt-4 space-y-2">
            <MetaRow label="Date, day, and time" value={dateTimeLabel} />
            <MetaRow label="Mode" value={roundtable.mode} />
            <MetaRow label={locationFieldLabel} value={locationLabel} />
            <MetaRow label="Status" value="Completed" />
            <MetaRow label="Total Applications" value={String(totalApplications)} />
            <MetaRow label="Participants Attended" value={String(participantsAttended)} />
            <MetaRow label="Recording Status" value={recordingStatus} />
          </div>

          {actionButtons}
        </div>

        {cardImage}
      </div>
    </article>
  );
}

export function RoundtablesAdmin() {
  const [roundtables, setRoundtables] = useState<Roundtable[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<FilterStatus>("upcoming");
  const [publishFilter, setPublishFilter] = useState<PublishFilter>("all");

  const load = useCallback(async () => {
    const res = await fetch("/api/roundtables");
    setRoundtables(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setForm(emptyForm);
    setShowForm(false);
  };

  const openAddForm = () => {
    setForm({ ...emptyForm, status: filter });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
      publishStatus: "draft" as const,
      recordingUrl: form.status === "past" ? form.recordingUrl : undefined,
      description: form.description,
    };

    await fetch("/api/roundtables", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    await load();
    resetForm();
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this roundtable event?")) return;
    await fetch(`/api/roundtables/${id}`, { method: "DELETE" });
    await load();
  };

  const handleDuplicate = async (id: string) => {
    await fetch(`/api/roundtables/${id}/duplicate`, { method: "POST" });
  };

  const handlePublishStatusChange = async (
    roundtable: Roundtable,
    publishStatus: RoundtablePublishStatus,
  ) => {
    await fetch(`/api/roundtables/${roundtable.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: roundtable.title,
        slug: roundtable.slug,
        image: roundtable.image,
        date: roundtable.date,
        day: roundtable.day,
        time: roundtable.time,
        mode: roundtable.mode,
        location: roundtable.location,
        platform: roundtable.platform,
        status: roundtable.status,
        publishStatus,
        recordingUrl: roundtable.recordingUrl,
        description: roundtable.description,
      }),
    });

    setPublishFilter(publishStatus);
  };

  const scheduleFiltered = useMemo(
    () => roundtables.filter((event) => event.status === filter),
    [roundtables, filter],
  );

  const publishCounts = useMemo(() => {
    return {
      all: scheduleFiltered.length,
      published: scheduleFiltered.filter(
        (event) => getRoundtablePublishStatus(event) === "published",
      ).length,
      draft: scheduleFiltered.filter((event) => getRoundtablePublishStatus(event) === "draft")
        .length,
      unpublished: scheduleFiltered.filter(
        (event) => getRoundtablePublishStatus(event) === "unpublished",
      ).length,
    };
  }, [scheduleFiltered]);

  const filtered = useMemo(() => {
    return scheduleFiltered.filter((event) => {
      if (publishFilter === "all") return true;
      return getRoundtablePublishStatus(event) === publishFilter;
    });
  }, [scheduleFiltered, publishFilter]);

  return (
    <div>
      <AdminPageHeader
        title="Roundtables"
        breadcrumbs={[
          { label: "Home", href: ADMIN_ROUTES.home },
          { label: "Core" },
          { label: "Roundtable", href: ADMIN_ROUTES.roundtableOverview },
          { label: "Roundtables" },
        ]}
        publicHref={ADMIN_ROUTES.publicRoundtable}
        actions={
          !showForm ? (
            <button type="button" onClick={openAddForm} className="btn-primary !rounded-full">
              Create Roundtable
            </button>
          ) : null
        }
      />

      {showForm ? (
        <div className="card mt-8 p-6">
          <h2 className="font-heading text-xl font-semibold text-foreground">Create Roundtable</h2>
          <div className="mt-6">
            <RoundtableEventForm
              form={form}
              setForm={setForm}
              onSubmit={handleSubmit}
              onCancel={resetForm}
              saving={saving}
            />
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-4 border-b border-border sm:flex-row sm:items-end sm:justify-between">
        <div
          role="tablist"
          aria-label="Roundtable schedule"
          className="flex gap-0"
        >
          {(
            [
              { value: "upcoming" as const, label: "Upcoming" },
              { value: "past" as const, label: "Past" },
            ] as const
          ).map((tab) => {
            const isActive = filter === tab.value;

            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.value)}
                className={`admin-tab -mb-px border-b-2 px-5 py-3 text-sm font-semibold ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted hover:border-border hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <label className="flex flex-col gap-1.5 pb-3 sm:min-w-[220px]">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            Visibility
          </span>
          <select
            value={publishFilter}
            onChange={(event) => setPublishFilter(event.target.value as PublishFilter)}
            className={`${adminInputClass} cursor-pointer`}
          >
            {publishFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} ({publishCounts[option.value]})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 space-y-6">
        {loading ? (
          <p className="text-muted">Loading roundtables...</p>
        ) : filtered.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="font-heading text-lg font-semibold text-foreground">
              No {filter === "upcoming" ? "upcoming" : "past"} roundtables match this filter
            </p>
            <p className="mt-2 text-sm text-muted">
              {publishFilter === "all"
                ? "Create a roundtable or switch tabs to see other items."
                : `No ${getPublishStatusLabel(publishFilter).toLowerCase()} roundtables here. Try "All visibility" to see everything.`}
            </p>
            {publishFilter !== "all" ? (
              <button
                type="button"
                onClick={() => setPublishFilter("all")}
                className="btn-primary mt-4 !rounded-full"
              >
                Show all visibility
              </button>
            ) : !showForm && filter === "upcoming" ? (
              <button type="button" onClick={openAddForm} className="btn-primary mt-4 !rounded-full">
                Create Roundtable
              </button>
            ) : null}
          </div>
        ) : (
          filtered.map((roundtable) => (
            <RoundtableAdminCard
              key={roundtable.id}
              roundtable={roundtable}
              scheduleStatus={filter}
              onDelete={handleDelete}
              onDuplicate={handleDuplicate}
              onPublishStatusChange={handlePublishStatusChange}
              onReload={load}
            />
          ))
        )}
      </div>
    </div>
  );
}
