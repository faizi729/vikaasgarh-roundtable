"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminField, adminInputClass, adminTextareaClass } from "@/components/admin/admin-field";
import type { CollectionConfig, CollectionField } from "@/lib/event-collection-config";
import type { EventCollectionKey } from "@/lib/types";

type ItemRecord = Record<string, string | boolean>;

function getEmptyForm(fields: CollectionField[]): ItemRecord {
  return fields.reduce<ItemRecord>((acc, field) => {
    if (field.type === "checkbox") {
      acc[field.key] = field.defaultValue === true;
    } else {
      acc[field.key] = typeof field.defaultValue === "string" ? field.defaultValue : "";
    }
    return acc;
  }, {});
}

function itemToForm(item: ItemRecord, fields: CollectionField[]): ItemRecord {
  const form = getEmptyForm(fields);
  for (const field of fields) {
    const value = item[field.key];
    if (field.type === "checkbox") {
      form[field.key] = Boolean(value);
    } else if (typeof value === "string") {
      form[field.key] = value;
    }
  }
  return form;
}

function renderItemSummary(item: ItemRecord, config: CollectionConfig) {
  const primary = String(item[config.fields[0]?.key ?? "name"] ?? "Untitled");
  const secondary = config.fields
    .slice(1, 3)
    .map((field) => item[field.key])
    .filter(Boolean)
    .map(String)
    .join(" · ");

  return { primary, secondary };
}

type EventCollectionCrudProps = {
  eventId: string;
  collection: EventCollectionKey;
  config: CollectionConfig;
  items?: ItemRecord[];
  compact?: boolean;
  onChanged?: () => void;
  showHeader?: boolean;
  titleOverride?: string;
  startInAddMode?: boolean;
};

export function EventCollectionCrud({
  eventId,
  collection,
  config,
  items: externalItems,
  compact = false,
  onChanged,
  showHeader = true,
  titleOverride,
  startInAddMode = false,
}: EventCollectionCrudProps) {
  const [items, setItems] = useState<ItemRecord[]>(externalItems ?? []);
  const [loading, setLoading] = useState(!externalItems);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ItemRecord>(() => getEmptyForm(config.fields));
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (externalItems) {
      setItems(externalItems);
      setLoading(false);
      return;
    }

    const res = await fetch(`/api/roundtables/${eventId}/${collection}`);
    if (res.ok) {
      setItems(await res.json());
    }
    setLoading(false);
  }, [collection, eventId, externalItems]);

  useEffect(() => {
    setLoading(true);
    void load();
  }, [load]);

  const resetForm = () => {
    setForm(getEmptyForm(config.fields));
    setEditingId(null);
    setShowForm(false);
  };

  const openAdd = () => {
    setForm(getEmptyForm(config.fields));
    setEditingId(null);
    setShowForm(true);
  };

  useEffect(() => {
    if (startInAddMode) {
      openAdd();
    }
  }, [startInAddMode]);

  const openEdit = (item: ItemRecord) => {
    setEditingId(String(item.id));
    setForm(itemToForm(item, config.fields));
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload: ItemRecord = {};
    for (const field of config.fields) {
      payload[field.key] = form[field.key];
    }

    if (collection === "registrations" || collection === "waitlist") {
      if (editingId) {
        const existing = items.find((item) => String(item.id) === editingId);
        payload.checkedIn = Boolean(existing?.checkedIn);
      } else {
        payload.checkedIn = false;
      }
    }

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/roundtables/${eventId}/${collection}/${editingId}`
      : `/api/roundtables/${eventId}/${collection}`;

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      resetForm();
      await load();
      onChanged?.();
    }

    setSaving(false);
  };

  const handleDelete = async (itemId: string) => {
    if (!confirm(`Delete this ${config.title.toLowerCase()} entry?`)) return;

    const res = await fetch(`/api/roundtables/${eventId}/${collection}/${itemId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      if (editingId === itemId) resetForm();
      await load();
      onChanged?.();
    }
  };

  const handleToggleCheckIn = async (item: ItemRecord) => {
    if (collection !== "registrations" && collection !== "waitlist") return;

    await fetch(`/api/roundtables/${eventId}/${collection}/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ checkedIn: !item.checkedIn }),
    });
    await load();
    onChanged?.();
  };

  return (
    <div>
      {showHeader ? (
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {titleOverride ?? config.title}
          </h3>
          {!showForm ? (
            <button
              type="button"
              onClick={openAdd}
              className="text-sm font-semibold text-primary hover:underline"
            >
              + {config.addLabel}
            </button>
          ) : null}
        </div>
      ) : null}

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className={`card mb-4 grid gap-4 ${
            compact ? "" : config.singleColumn ? "max-w-xl p-5" : "p-5 sm:grid-cols-2"
          }`}
        >
          <h4
            className={`font-heading font-semibold text-foreground ${
              config.singleColumn ? "" : "sm:col-span-2"
            }`}
          >
            {editingId ? `Edit ${config.title}` : config.addLabel}
          </h4>

          {config.fields.map((field) => (
            <AdminField key={field.key} label={field.label}>
              {field.type === "textarea" ? (
                <textarea
                  className={adminTextareaClass}
                  value={String(form[field.key] ?? "")}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  required={field.required}
                  placeholder={field.placeholder}
                />
              ) : field.type === "select" ? (
                <select
                  className={adminInputClass}
                  value={String(form[field.key] ?? "")}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  required={field.required}
                >
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : field.type === "checkbox" ? (
                <label className="inline-flex items-center gap-2 text-sm text-foreground">
                  <input
                    type="checkbox"
                    checked={Boolean(form[field.key])}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.checked })}
                  />
                  Mark as checked in
                </label>
              ) : (
                <input
                  className={adminInputClass}
                  type={field.type}
                  value={String(form[field.key] ?? "")}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  required={field.required}
                  placeholder={field.placeholder}
                />
              )}
            </AdminField>
          ))}

          <div
            className={`flex flex-wrap gap-2 ${config.singleColumn ? "" : "sm:col-span-2"}`}
          >
            <button type="submit" className="btn-primary !rounded-full" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update" : "Add"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      {loading ? (
        <p className="text-sm text-muted">Loading...</p>
      ) : items.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface-muted px-4 py-8 text-center text-sm text-muted">
          {config.emptyMessage}
          {!showForm && !showHeader ? (
            <div className="mt-3">
              <button
                type="button"
                onClick={openAdd}
                className="text-sm font-semibold text-primary hover:underline"
              >
                + {config.addLabel}
              </button>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const { primary, secondary } = renderItemSummary(item, config);

            return (
              <div
                key={String(item.id)}
                className="rounded-lg border border-border bg-white px-4 py-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-foreground">{primary}</p>
                    {secondary ? <p className="mt-1 text-sm text-muted">{secondary}</p> : null}
                    {collection === "discussions" && item.message ? (
                      <p className="mt-2 text-sm text-muted">{String(item.message)}</p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {(collection === "registrations" || collection === "waitlist") && (
                      <button
                        type="button"
                        onClick={() => handleToggleCheckIn(item)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.checkedIn
                            ? "bg-accent-green/15 text-accent-green-dark"
                            : "border border-border text-muted"
                        }`}
                      >
                        {item.checkedIn ? "Checked in" : "Check in"}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(String(item.id))}
                      className="rounded-lg border border-maroon/30 px-3 py-1.5 text-sm font-medium text-maroon"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
