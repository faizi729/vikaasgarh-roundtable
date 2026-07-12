"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminField, adminInputClass } from "@/components/admin/admin-field";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ADMIN_ROUTES } from "@/lib/admin-routes";
import type { Panelist, ProfileIcon } from "@/lib/types";

type FormState = {
  photo: string;
  fullName: string;
  designation: string;
  organization: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  website: string;
};

const emptyForm: FormState = {
  photo: "",
  fullName: "",
  designation: "",
  organization: "",
  linkedin: "",
  twitter: "",
  instagram: "",
  website: "",
};

function formToProfileIcons(form: FormState): ProfileIcon[] {
  const icons: ProfileIcon[] = [];
  if (form.linkedin) icons.push({ platform: "linkedin", url: form.linkedin });
  if (form.twitter) icons.push({ platform: "twitter", url: form.twitter });
  if (form.instagram) icons.push({ platform: "instagram", url: form.instagram });
  if (form.website) icons.push({ platform: "website", url: form.website });
  return icons;
}

function panelistToForm(panelist: Panelist): FormState {
  const get = (platform: ProfileIcon["platform"]) =>
    panelist.profileIcons.find((i) => i.platform === platform)?.url ?? "";

  return {
    photo: panelist.photo,
    fullName: panelist.fullName,
    designation: panelist.designation,
    organization: panelist.organization,
    linkedin: get("linkedin"),
    twitter: get("twitter"),
    instagram: get("instagram"),
    website: get("website"),
  };
}

export function PanelistsAdmin() {
  const [panelists, setPanelists] = useState<Panelist[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/panelists");
    setPanelists(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      photo: form.photo,
      fullName: form.fullName,
      designation: form.designation,
      organization: form.organization,
      profileIcons: formToProfileIcons(form),
    };

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/panelists/${editingId}` : "/api/panelists";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    await load();
    resetForm();
    setSaving(false);
  };

  const handleEdit = (panelist: Panelist) => {
    setEditingId(panelist.id);
    setForm(panelistToForm(panelist));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this panelist?")) return;
    await fetch(`/api/panelists/${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    await load();
  };

  return (
    <div>
      <AdminPageHeader
        title="Panelists"
        breadcrumbs={[
          { label: "Home", href: ADMIN_ROUTES.home },
          { label: "Core" },
          { label: "Roundtable", href: ADMIN_ROUTES.roundtableOverview },
          { label: "Panelists" },
        ]}
        description="Manage photo, profile details, and social profile icon links."
        publicHref={ADMIN_ROUTES.publicRoundtable}
      />

      <form onSubmit={handleSubmit} className="card mt-8 grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="font-heading text-xl font-semibold text-foreground sm:col-span-2">
          {editingId ? "Edit Panelist" : "Add Panelist"}
        </h2>

        <AdminField label="Photo (image URL)">
          <input
            className={adminInputClass}
            value={form.photo}
            onChange={(e) => setForm({ ...form, photo: e.target.value })}
            placeholder="https://example.com/photo.jpg"
          />
        </AdminField>

        <AdminField label="Full Name">
          <input
            className={adminInputClass}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
          />
        </AdminField>

        <AdminField label="Designation">
          <input
            className={adminInputClass}
            value={form.designation}
            onChange={(e) => setForm({ ...form, designation: e.target.value })}
            required
          />
        </AdminField>

        <AdminField label="Organization">
          <input
            className={adminInputClass}
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            required
          />
        </AdminField>

        <p className="text-sm font-semibold text-foreground sm:col-span-2">Profile Icons</p>

        <AdminField label="LinkedIn URL">
          <input
            className={adminInputClass}
            type="url"
            value={form.linkedin}
            onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
          />
        </AdminField>

        <AdminField label="Twitter / X URL">
          <input
            className={adminInputClass}
            type="url"
            value={form.twitter}
            onChange={(e) => setForm({ ...form, twitter: e.target.value })}
          />
        </AdminField>

        <AdminField label="Instagram URL">
          <input
            className={adminInputClass}
            type="url"
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
          />
        </AdminField>

        <AdminField label="Website URL">
          <input
            className={adminInputClass}
            type="url"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </AdminField>

        {form.photo ? (
          <div className="sm:col-span-2">
            <p className="mb-2 text-xs font-medium text-muted">Photo preview</p>
            <img src={form.photo} alt="Photo preview" className="h-16 w-16 rounded-full object-cover" />
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button type="submit" className="btn-primary !rounded-full" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Update Panelist" : "Add Panelist"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="mt-8 space-y-3">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : (
          panelists.map((panelist) => (
            <article key={panelist.id} className="card flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="flex items-center gap-3">
                {panelist.photo ? (
                  <img
                    src={panelist.photo}
                    alt={panelist.fullName}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 font-heading font-bold text-primary">
                    {panelist.fullName
                      .split(" ")
                      .map((p) => p[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                )}
                <div>
                  <p className="font-heading font-semibold text-foreground">{panelist.fullName}</p>
                  <p className="text-sm text-muted">{panelist.designation}</p>
                  <p className="text-sm text-muted">{panelist.organization}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(panelist)}
                  className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(panelist.id)}
                  className="rounded-lg border border-maroon/30 px-3 py-1.5 text-sm font-medium text-maroon"
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
