"use client";

import { useMemo } from "react";
import { AdminField, adminInputClass, adminTextareaClass } from "@/components/admin/admin-field";
import {
  WEEKDAYS,
  displayDateToInputValue,
  displayTimeRangeToInputs,
  getWeekdayFromInputDate,
  inputValueToDisplayDate,
  inputsToDisplayTimeRange,
} from "@/lib/roundtable-form-datetime";
import type { RoundtableMode, RoundtableStatus } from "@/lib/types";

export type RoundtableFormState = {
  title: string;
  slug: string;
  image: string;
  date: string;
  day: string;
  time: string;
  mode: RoundtableMode;
  location: string;
  platform: string;
  status: RoundtableStatus;
  recordingUrl: string;
  description: string;
};

type RoundtableEventFormProps = {
  form: RoundtableFormState;
  setForm: React.Dispatch<React.SetStateAction<RoundtableFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  saving: boolean;
  editing?: boolean;
};

export function RoundtableEventForm({
  form,
  setForm,
  onSubmit,
  onCancel,
  saving,
  editing = false,
}: RoundtableEventFormProps) {
  const dateInputValue = useMemo(() => displayDateToInputValue(form.date), [form.date]);
  const timeInputs = useMemo(() => displayTimeRangeToInputs(form.time), [form.time]);

  const handleDateChange = (value: string) => {
    setForm({
      ...form,
      date: inputValueToDisplayDate(value),
      day: getWeekdayFromInputDate(value),
    });
  };

  const handleTimeChange = (field: "start" | "end", value: string) => {
    const nextStart = field === "start" ? value : timeInputs.start;
    const nextEnd = field === "end" ? value : timeInputs.end;

    setForm({
      ...form,
      time: inputsToDisplayTimeRange(nextStart, nextEnd),
    });
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <AdminField label="Title">
        <input
          className={adminInputClass}
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
      </AdminField>

      <AdminField label="Slug (optional)">
        <input
          className={adminInputClass}
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          placeholder="auto-generated-from-title"
        />
      </AdminField>

      <AdminField label="Image URL">
        <input
          className={adminInputClass}
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          required
        />
      </AdminField>

      <AdminField label="Status">
        <select
          className={adminInputClass}
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value as RoundtableStatus })
          }
        >
          <option value="upcoming">Upcoming</option>
          <option value="past">Past</option>
        </select>
      </AdminField>

      <AdminField label="Date">
        <input
          className={adminInputClass}
          type="date"
          value={dateInputValue}
          onChange={(e) => handleDateChange(e.target.value)}
          required
        />
      </AdminField>

      <AdminField label="Day">
        <select
          className={adminInputClass}
          value={form.day}
          onChange={(e) => setForm({ ...form, day: e.target.value })}
          required
        >
          <option value="" disabled>
            Select day
          </option>
          {WEEKDAYS.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </AdminField>

      <AdminField label="Start time">
        <input
          className={adminInputClass}
          type="time"
          value={timeInputs.start}
          onChange={(e) => handleTimeChange("start", e.target.value)}
          required
        />
      </AdminField>

      <AdminField label="End time">
        <input
          className={adminInputClass}
          type="time"
          value={timeInputs.end}
          onChange={(e) => handleTimeChange("end", e.target.value)}
          required
        />
      </AdminField>

      <AdminField label="Mode">
        <select
          className={adminInputClass}
          value={form.mode}
          onChange={(e) => setForm({ ...form, mode: e.target.value as RoundtableMode })}
        >
          <option value="Offline">Offline</option>
          <option value="Online">Online</option>
        </select>
      </AdminField>

      {form.mode === "Offline" ? (
        <AdminField label="Location">
          <input
            className={adminInputClass}
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
        </AdminField>
      ) : (
        <AdminField label="Platform">
          <input
            className={adminInputClass}
            value={form.platform}
            onChange={(e) => setForm({ ...form, platform: e.target.value })}
            required
          />
        </AdminField>
      )}

      {form.status === "past" ? (
        <AdminField label="Recording URL">
          <input
            className={adminInputClass}
            type="url"
            value={form.recordingUrl}
            onChange={(e) => setForm({ ...form, recordingUrl: e.target.value })}
          />
        </AdminField>
      ) : null}

      <AdminField label="Description">
        <textarea
          className={`${adminTextareaClass} sm:col-span-2`}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
      </AdminField>

      <div className="flex flex-wrap gap-2 sm:col-span-2">
        <button type="submit" className="btn-primary !rounded-full" disabled={saving}>
          {saving ? "Saving..." : editing ? "Update Roundtable" : "Create Roundtable"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
