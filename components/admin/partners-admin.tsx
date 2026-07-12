"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminField, adminInputClass } from "@/components/admin/admin-field";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ADMIN_ROUTES } from "@/lib/admin-routes";
import type { Partner } from "@/lib/types";

const emptyForm = { logo: "", name: "", website: "" };

export function PartnersAdmin() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/partners");
    setPartners(await res.json());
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

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/partners/${editingId}` : "/api/partners";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    await load();
    resetForm();
    setSaving(false);
  };

  const handleEdit = (partner: Partner) => {
    setEditingId(partner.id);
    setForm({ logo: partner.logo, name: partner.name, website: partner.website });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this partner?")) return;
    await fetch(`/api/partners/${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    await load();
  };

  return (
    <div>
      <AdminPageHeader
        title="Partners"
        breadcrumbs={[
          { label: "Home", href: ADMIN_ROUTES.home },
          { label: "Core" },
          { label: "Roundtable", href: ADMIN_ROUTES.roundtableOverview },
          { label: "Partners" },
        ]}
        description="Manage partner logo, name, and website link."
        publicHref={ADMIN_ROUTES.publicRoundtable}
      />

      <form onSubmit={handleSubmit} className="card mt-8 grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="font-heading text-xl font-semibold text-foreground sm:col-span-2">
          {editingId ? "Edit Partner" : "Add Partner"}
        </h2>

        <AdminField label="Partner Logo (image URL)">
          <input
            className={adminInputClass}
            value={form.logo}
            onChange={(e) => setForm({ ...form, logo: e.target.value })}
            placeholder="https://example.com/logo.png"
          />
        </AdminField>

        <AdminField label="Partner Name">
          <input
            className={adminInputClass}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </AdminField>

        <AdminField label="Website Link">
          <input
            className={`${adminInputClass} sm:col-span-2`}
            type="url"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            required
          />
        </AdminField>

        {form.logo ? (
          <div className="sm:col-span-2">
            <p className="mb-2 text-xs font-medium text-muted">Logo preview</p>
            <img src={form.logo} alt="Logo preview" className="h-14 w-14 rounded-lg object-contain" />
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button type="submit" className="btn-primary !rounded-full" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Update Partner" : "Add Partner"}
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
          partners.map((partner) => (
            <article key={partner.id} className="card flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="flex items-center gap-3">
                {partner.logo ? (
                  <img src={partner.logo} alt={partner.name} className="h-12 w-12 rounded-lg object-contain" />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 font-heading font-bold text-primary">
                    {partner.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-heading font-semibold text-foreground">{partner.name}</p>
                  <a href={partner.website} target="_blank" rel="noopener noreferrer" className="text-sm">
                    {partner.website}
                  </a>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(partner)}
                  className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(partner.id)}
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
