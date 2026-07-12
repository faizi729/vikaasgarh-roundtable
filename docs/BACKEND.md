# VikaasGarh Roundtable — Backend Documentation

This document describes the backend architecture, APIs, data layer, and admin system built for the **VikaasGarh Roundtable** project (`vik-web`).

---

## Overview

The backend is implemented as **Next.js App Router API routes** with **JSON file storage** on the local filesystem. There is no separate database server. Content managed in the admin panel is persisted under `data/` and consumed by both the admin UI and the public website.

### What is built

| Area | Status |
|------|--------|
| Partners CRUD | Done |
| Panelists CRUD | Done |
| Roundtable Events CRUD | Done |
| Nested event collections CRUD | Done |
| Admin panel UI | Done |
| Public site wired to backend data | Done |
| User registration & login | Done |
| Roundtable application submissions | Done |
| Admin API authentication | **Not implemented** |
| Database (Postgres/Mongo/etc.) | **Not implemented** |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js App (vik-web)                   │
├──────────────────────────┬──────────────────────────────────┤
│   Public Site          │   Admin Panel                     │
│   /roundtable          │   /admin/roundtable/*             │
│   /login, /register    │   Partners, Panelists, Events     │
│   /application-form    │   Event detail tabs               │
└───────────┬────────────┴──────────────┬────────────────────┘
            │                           │
            ▼                           ▼
┌─────────────────────────────────────────────────────────────┐
│              API Routes  (app/api/*)                          │
│   partners · panelists · roundtables · auth · applications  │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Data Layer  (lib/*)                            │
│   store.ts · users-store.ts · applications-store.ts         │
│   roundtable-collections.ts · roundtable-normalize.ts       │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              JSON Files  (data/)                            │
│   partners.json · panelists.json · roundtables.json       │
│   users.json · applications.json                            │
└─────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Storage:** JSON files via Node.js `fs/promises`
- **Auth:** HMAC-signed HTTP-only session cookies + bcrypt password hashing
- **Password hashing:** `bcryptjs`

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `AUTH_SECRET` | Recommended in production | Secret used to sign session tokens. Defaults to a dev fallback if unset. |
| `NODE_ENV` | Auto-set | When `production`, session cookies use `secure: true`. |

Example `.env.local`:

```env
AUTH_SECRET=your-long-random-secret-here
```

---

## Data Storage

All persistent data lives in the `data/` directory at the project root. Files are auto-created with seed data on first read if missing.

| File | Store module | Description |
|------|--------------|-------------|
| `data/partners.json` | `lib/store.ts` | Global ecosystem partners shown on the landing page |
| `data/panelists.json` | `lib/store.ts` | Global panelists shown on the landing page |
| `data/roundtables.json` | `lib/store.ts` | Roundtable events with nested collections |
| `data/users.json` | `lib/users-store.ts` | Registered user accounts |
| `data/applications.json` | `lib/applications-store.ts` | Submitted roundtable applications |

### Seed data

On first run, empty or sample seed data is written:

- **Partners:** 3 sample Chhattisgarh ecosystem partners
- **Panelists:** 3 sample panelists
- **Roundtables:** Empty array (`[]`) — events must be added via admin
- **Users / Applications:** Empty arrays

---

## Data Models

Defined in `lib/types.ts`.

### Partner

```ts
{
  id: string;
  logo: string;      // URL
  name: string;
  website: string;
}
```

### Panelist

```ts
{
  id: string;
  photo: string;     // URL
  fullName: string;
  designation: string;
  organization: string;
  profileIcons: { platform: "linkedin" | "twitter" | "instagram" | "website"; url: string }[];
}
```

### Roundtable (Event)

```ts
{
  id: string;
  slug: string;              // URL slug, auto-generated from title
  title: string;
  image: string;
  date: string;              // e.g. "15 July"
  day: string;               // e.g. "Tuesday"
  time: string;
  mode: "Online" | "Offline";
  location?: string;         // when Offline
  platform?: string;         // when Online
  status: "upcoming" | "past";
  recordingUrl?: string;
  description: string;

  // Nested collections (per event)
  people: EventPerson[];
  emails: EventEmail[];
  registrations: EventRegistration[];
  waitlist: EventRegistration[];
  surveys: EventSurvey[];
  cohosts: EventPerson[];
  sponsors: EventSponsor[];
  eventPartners: EventPartnerLink[];
  startups: EventStartup[];
  media: EventMediaItem[];
  discussions: EventDiscussion[];
}
```

### User

```ts
{
  id: string;
  name: string;
  email: string;
  passwordHash: string;   // bcrypt, never returned to client
  createdAt: string;      // ISO timestamp
}
```

### Application

```ts
{
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  projectTitle: string;
  description: string;
  createdAt: string;
}
```

---

## Authentication

Implemented in `lib/auth.ts`.

### How it works

1. User registers or logs in via `/api/auth/register` or `/api/auth/login`.
2. Server creates an HMAC-SHA256 signed session token containing `userId` and expiry.
3. Token is stored in an HTTP-only cookie named `vik_session` (7-day max age).
4. `getCurrentUser()` reads and validates the cookie on each request.

### Session security

- Signed with `AUTH_SECRET` using timing-safe comparison
- HTTP-only cookie (not accessible from JavaScript)
- `secure` flag enabled in production
- `sameSite: lax`

### Protected endpoints

| Endpoint | Auth required |
|----------|---------------|
| `POST /api/applications` | Yes — must be logged in |
| `GET /api/auth/me` | Optional — returns `null` if not logged in |
| All other API routes | **No auth** (admin APIs are open) |

---

## API Reference

Base URL (local): `http://localhost:3000`

### Partners

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/partners` | List all partners |
| `POST` | `/api/partners` | Create partner |
| `PUT` | `/api/partners/[id]` | Update partner |
| `DELETE` | `/api/partners/[id]` | Delete partner |

**POST body:**

```json
{
  "name": "Partner Name",
  "logo": "https://...",
  "website": "https://..."
}
```

---

### Panelists

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/panelists` | List all panelists |
| `POST` | `/api/panelists` | Create panelist |
| `PUT` | `/api/panelists/[id]` | Update panelist |
| `DELETE` | `/api/panelists/[id]` | Delete panelist |

**POST body:**

```json
{
  "fullName": "Dr. Example",
  "photo": "https://...",
  "designation": "Mentor",
  "organization": "Org Name",
  "profileIcons": [{ "platform": "linkedin", "url": "https://..." }]
}
```

---

### Roundtable Events

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/roundtables` | List all events |
| `POST` | `/api/roundtables` | Create event |
| `GET` | `/api/roundtables/[id]` | Get single event |
| `PUT` | `/api/roundtables/[id]` | Update event (preserves nested collections) |
| `DELETE` | `/api/roundtables/[id]` | Delete event |

**POST body (create):**

```json
{
  "title": "July Roundtable",
  "image": "https://...",
  "date": "15 July",
  "day": "Tuesday",
  "time": "4:00 PM",
  "mode": "Offline",
  "location": "Raipur",
  "status": "upcoming",
  "description": "Event description..."
}
```

- `slug` is auto-generated from `title` if not provided.
- Nested collections are initialized as empty arrays on create.
- `PUT` merges with existing data — nested collections are **not** wiped on update.

---

### Event Nested Collections

Each roundtable event supports nested sub-collections managed independently.

| Collection key | Admin tab | Description |
|----------------|-----------|-------------|
| `people` | People | Speakers, panelists attached to event |
| `cohosts` | Cohost | Event cohosts |
| `registrations` | Registrations | Registered attendees |
| `waitlist` | Waitlist | Waitlisted attendees |
| `emails` | Emails | Scheduled email campaigns |
| `surveys` | Surveys | Post-event surveys |
| `sponsors` | Sponsors | Event sponsors |
| `eventPartners` | Partners | Partners linked to this event |
| `startups` | Startups | Startups pitching at event |
| `media` | Media | Images, videos, links |
| `discussions` | (sidebar) | Event discussions |

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/roundtables/[id]/[collection]` | List items in collection |
| `POST` | `/api/roundtables/[id]/[collection]` | Add item |
| `PUT` | `/api/roundtables/[id]/[collection]/[itemId]` | Update item |
| `DELETE` | `/api/roundtables/[id]/[collection]/[itemId]` | Delete item |

Field schemas for each collection are defined in `lib/event-collection-config.ts` and drive the admin CRUD forms.

---

### Auth

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/auth/register` | Create account + auto-login |
| `POST` | `/api/auth/login` | Login |
| `POST` | `/api/auth/logout` | Clear session cookie |
| `GET` | `/api/auth/me` | Get current user or `null` |

**Register body:**

```json
{
  "name": "Full Name",
  "email": "user@example.com",
  "password": "min6chars"
}
```

**Login body:**

```json
{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

**Success response:**

```json
{
  "user": {
    "id": "uuid",
    "name": "Full Name",
    "email": "user@example.com"
  }
}
```

---

### Applications

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/applications` | Submit roundtable application (auth required) |

**Body:**

```json
{
  "fullName": "Applicant Name",
  "email": "applicant@example.com",
  "phone": "+91 9876543210",
  "category": "Startup Founder",
  "projectTitle": "My Project",
  "description": "What I am building..."
}
```

Returns `401` if not logged in. Application is linked to the authenticated user via `userId`.

---

## Admin Panel

Accessible at `/admin`. No login gate on admin routes yet.

### Sidebar navigation

| Route | Purpose |
|-------|---------|
| `/admin` | Dashboard |
| `/admin/roundtable/partners` | Manage global partners |
| `/admin/roundtable/panelists` | Manage global panelists |
| `/admin/roundtable/events` | List events (upcoming / past filters) |
| `/admin/roundtable/events/[id]` | Event detail with tabs |

### Event detail tabs

Startup Grind–style event management UI with:

- **Overview** — date, location, description preview
- **Details** — edit core event fields
- **People, Registrations, Waitlist, Surveys, Emails**
- **Cohost, Sponsors, Partners, Startups, Media**
- **Recordings** — recording URL for past events
- **Analytics** — placeholder tab

Each collection tab uses the reusable `EventCollectionCrud` component (`components/admin/event-collection-crud.tsx`).

---

## Public Site Integration

Server-side helpers in `lib/roundtables-data.ts` read from the same JSON store:

| Helper | Purpose |
|--------|---------|
| `getPartners()` | Landing page partners section |
| `getPanelists()` | Landing page panelists section |
| `getUpcomingRoundtables()` | Upcoming events |
| `getPastRoundtables()` | Past events |
| `getRoundtableBySlug(slug)` | Public event detail page |
| `hasRoundtableEvents()` | Conditionally show/hide events nav & sections |

### Public vs private data

The public event detail page (`components/roundtable-detail-view.tsx`) shows:

- Event overview, people, cohosts, sponsors, partners, startups, media, surveys, recording, discussions
- Registration **count** only

It does **not** expose:

- Registration emails / personal details
- Waitlist entries
- Internal scheduled emails

---

## Key Library Files

| File | Role |
|------|------|
| `lib/store.ts` | Core JSON read/write for partners, panelists, roundtables |
| `lib/users-store.ts` | User account persistence |
| `lib/applications-store.ts` | Application submission persistence |
| `lib/auth.ts` | Session creation, validation, cookie helpers |
| `lib/roundtable-normalize.ts` | Ensures all nested collections exist on events |
| `lib/roundtable-collections.ts` | CRUD helpers for nested event collections |
| `lib/event-collection-config.ts` | Admin form field definitions per collection |
| `lib/roundtables-data.ts` | Public-site data access helpers |
| `lib/roundtable-date.ts` | Date parsing for event cards |

---

## Running Locally

```bash
npm install
npm run dev
```

- Public site: [http://localhost:3000/roundtable](http://localhost:3000/roundtable)
- Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)
- API example: [http://localhost:3000/api/partners](http://localhost:3000/api/partners)

Production build:

```bash
npm run build
npm start
```

---

## Known Limitations

1. **No admin authentication** — anyone with `/admin` URL can manage content. Admin API routes are not protected.
2. **File-based storage** — not suitable for high concurrency or multi-instance deployments without a shared filesystem.
3. **No file upload API** — images/logos use URL strings only.
4. **No application review UI** — applications are stored in JSON but not yet viewable in admin.
5. **No email notifications** — registration, application, or event emails are not sent.
6. **Single-server sessions** — session tokens are stateless (cookie-based); no session revocation list.

---

## Suggested Next Steps

- [ ] Add admin authentication (separate admin users or role-based access)
- [ ] Migrate `data/` to a database (PostgreSQL, SQLite, or D1)
- [ ] Add admin UI for viewing/managing applications
- [ ] Add image upload (R2, S3, or local `public/uploads`)
- [ ] Add rate limiting on auth endpoints
- [ ] Add API validation middleware (Zod schemas)
- [ ] Deploy with persistent volume for `data/` or external DB

---

## File Structure (Backend)

```
app/
  api/
    auth/
      login/route.ts
      logout/route.ts
      me/route.ts
      register/route.ts
    applications/route.ts
    partners/
      route.ts
      [id]/route.ts
    panelists/
      route.ts
      [id]/route.ts
    roundtables/
      route.ts
      [id]/route.ts
      [id]/[collection]/route.ts
      [id]/[collection]/[itemId]/route.ts
  admin/
    layout.tsx
    roundtable/
      partners/page.tsx
      panelists/page.tsx
      events/page.tsx
      events/[id]/page.tsx

components/admin/
  admin-sidebar.tsx
  partners-admin.tsx
  panelists-admin.tsx
  roundtables-admin.tsx
  event-detail-admin.tsx
  event-collection-crud.tsx
  roundtable-event-form.tsx

data/
  partners.json
  panelists.json
  roundtables.json
  users.json          (created on first register)
  applications.json   (created on first application)

lib/
  store.ts
  users-store.ts
  applications-store.ts
  auth.ts
  types.ts
  roundtable-normalize.ts
  roundtable-collections.ts
  event-collection-config.ts
  roundtables-data.ts
```

---

*Last updated: July 2026 — reflects backend work completed through admin CRUD, auth, applications, and public site wiring.*
