import type { EventCollectionKey } from "@/lib/types";

export type FieldType = "text" | "email" | "url" | "textarea" | "select" | "checkbox";

export type CollectionField = {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: { label: string; value: string }[];
  defaultValue?: string | boolean;
};

export type CollectionConfig = {
  title: string;
  addLabel: string;
  emptyMessage: string;
  fields: CollectionField[];
  singleColumn?: boolean;
};

export const COLLECTION_CONFIGS: Record<EventCollectionKey, CollectionConfig> = {
  people: {
    title: "People",
    addLabel: "Add person",
    emptyMessage: "No people added",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "email", label: "Email", type: "email", required: true },
      { key: "role", label: "Role", type: "text", required: true, placeholder: "Speaker, Panelist..." },
      { key: "photo", label: "Photo URL", type: "url" },
    ],
  },
  cohosts: {
    title: "Cohost",
    addLabel: "Add cohost",
    emptyMessage: "No cohosts added",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "email", label: "Email", type: "email", required: true },
      { key: "role", label: "Role", type: "text", required: true, defaultValue: "Cohost" },
      { key: "photo", label: "Photo URL", type: "url" },
    ],
  },
  emails: {
    title: "Emails",
    addLabel: "Add email",
    emptyMessage: "No emails scheduled",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      {
        key: "scheduledAt",
        label: "Scheduled at",
        type: "text",
        required: true,
        placeholder: "Jul 11, 2026 - 9:30 AM (GMT+5:30)",
      },
    ],
  },
  registrations: {
    title: "Registrations",
    addLabel: "Add registration",
    emptyMessage: "No registrations yet",
    singleColumn: true,
    fields: [
      { key: "name", label: "Name", type: "text", required: true, placeholder: "Attendee name" },
      {
        key: "email",
        label: "Email",
        type: "text",
        required: true,
        placeholder: "name@example.com",
      },
    ],
  },
  waitlist: {
    title: "Waitlist",
    addLabel: "Add to waitlist",
    emptyMessage: "No one on the waitlist",
    singleColumn: true,
    fields: [
      { key: "name", label: "Name", type: "text", required: true, placeholder: "Attendee name" },
      {
        key: "email",
        label: "Email",
        type: "text",
        required: true,
        placeholder: "name@example.com",
      },
    ],
  },
  surveys: {
    title: "Surveys",
    addLabel: "Add survey",
    emptyMessage: "No surveys added",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "url", label: "Survey URL", type: "url", required: true },
    ],
  },
  sponsors: {
    title: "Sponsors",
    addLabel: "Add sponsor",
    emptyMessage: "No sponsors added",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "logo", label: "Logo URL", type: "url" },
      { key: "website", label: "Website", type: "url" },
      { key: "tier", label: "Tier", type: "text", placeholder: "Gold, Silver..." },
    ],
  },
  eventPartners: {
    title: "Partners",
    addLabel: "Add partner",
    emptyMessage: "No partners linked to this event",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "logo", label: "Logo URL", type: "url" },
      { key: "website", label: "Website", type: "url" },
    ],
  },
  startups: {
    title: "Startups",
    addLabel: "Add startup",
    emptyMessage: "No startups added",
    fields: [
      { key: "name", label: "Startup name", type: "text", required: true },
      { key: "founder", label: "Founder", type: "text", required: true },
      { key: "pitch", label: "Pitch", type: "textarea" },
    ],
  },
  media: {
    title: "Media",
    addLabel: "Add media",
    emptyMessage: "No media added",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "url", label: "URL", type: "url", required: true },
      {
        key: "type",
        label: "Type",
        type: "select",
        required: true,
        defaultValue: "image",
        options: [
          { label: "Image", value: "image" },
          { label: "Video", value: "video" },
          { label: "Link", value: "link" },
        ],
      },
    ],
  },
  discussions: {
    title: "Discussions",
    addLabel: "New discussion",
    emptyMessage: "There are no discussions yet.",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "author", label: "Author", type: "text", required: true },
      { key: "message", label: "Message", type: "textarea", required: true },
    ],
  },
};

export const TAB_COLLECTION_MAP = {
  People: "people",
  Registrations: "registrations",
  Waitlist: "waitlist",
  Surveys: "surveys",
  Emails: "emails",
  Cohost: "cohosts",
  Sponsors: "sponsors",
  Partners: "eventPartners",
  Startups: "startups",
  Media: "media",
} as const;
