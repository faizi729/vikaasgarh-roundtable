import Link from "next/link";
import { parseDateParts } from "@/lib/roundtable-date";
import type {
  EventDiscussion,
  EventMediaItem,
  EventPartnerLink,
  EventPerson,
  EventSponsor,
  EventStartup,
  EventSurvey,
  Roundtable,
} from "@/lib/types";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
      {children}
    </h2>
  );
}

function EmptyBlock({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-muted px-4 py-8 text-center text-sm text-muted">
      {message}
    </div>
  );
}

function PersonCard({ person }: { person: EventPerson }) {
  const initials = person.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="flex items-center gap-4 rounded-lg border border-border bg-white px-4 py-3">
      {person.photo ? (
        <img
          src={person.photo}
          alt={person.name}
          className="h-12 w-12 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
          {initials}
        </div>
      )}
      <div>
        <p className="font-heading font-semibold text-foreground">{person.name}</p>
        <p className="text-sm text-muted">{person.role}</p>
      </div>
    </article>
  );
}

function PeopleSection({ title, people }: { title: string; people: EventPerson[] }) {
  if (people.length === 0) return null;

  return (
    <section>
      <SectionTitle>{title}</SectionTitle>
      <div className="mt-4 space-y-3">
        {people.map((person) => (
          <PersonCard key={person.id} person={person} />
        ))}
      </div>
    </section>
  );
}

function SponsorsSection({ sponsors }: { sponsors: EventSponsor[] }) {
  if (sponsors.length === 0) return null;

  return (
    <section>
      <SectionTitle>Sponsors</SectionTitle>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {sponsors.map((sponsor) => (
          <article key={sponsor.id} className="card p-4">
            <div className="flex items-center gap-3">
              {sponsor.logo ? (
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className="h-12 w-12 rounded-lg object-contain"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 font-heading text-sm font-bold text-primary">
                  {sponsor.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-heading font-semibold text-foreground">{sponsor.name}</p>
                {sponsor.tier ? (
                  <p className="text-xs font-bold uppercase tracking-wide text-secondary">
                    {sponsor.tier}
                  </p>
                ) : null}
              </div>
            </div>
            {sponsor.website ? (
              <a
                href={sponsor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
              >
                Visit website
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function PartnersSection({ partners }: { partners: EventPartnerLink[] }) {
  if (partners.length === 0) return null;

  return (
    <section>
      <SectionTitle>Partners</SectionTitle>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {partners.map((partner) => (
          <article key={partner.id} className="card p-4">
            <div className="flex items-center gap-3">
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 w-12 rounded-lg object-contain"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 font-heading text-sm font-bold text-primary">
                  {partner.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <p className="font-heading font-semibold text-foreground">{partner.name}</p>
            </div>
            {partner.website ? (
              <a
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
              >
                Visit website
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function StartupsSection({ startups }: { startups: EventStartup[] }) {
  if (startups.length === 0) return null;

  return (
    <section>
      <SectionTitle>Startups</SectionTitle>
      <div className="mt-4 space-y-3">
        {startups.map((startup) => (
          <article key={startup.id} className="rounded-lg border border-border bg-white px-4 py-4">
            <p className="font-heading text-lg font-semibold text-foreground">{startup.name}</p>
            <p className="mt-1 text-sm text-muted">Founder: {startup.founder}</p>
            {startup.pitch ? <p className="mt-3 text-sm text-foreground/85">{startup.pitch}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function MediaSection({ media }: { media: EventMediaItem[] }) {
  if (media.length === 0) return null;

  return (
    <section>
      <SectionTitle>Media</SectionTitle>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {media.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-lg border border-border bg-white">
            {item.type === "image" ? (
              <img src={item.url} alt={item.title} className="h-40 w-full object-cover" />
            ) : null}
            <div className="p-4">
              <p className="font-heading font-semibold text-foreground">{item.title}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted">
                {item.type}
              </p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
              >
                {item.type === "video" ? "Watch" : "Open link"}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SurveysSection({ surveys }: { surveys: EventSurvey[] }) {
  if (surveys.length === 0) return null;

  return (
    <section>
      <SectionTitle>Surveys</SectionTitle>
      <div className="mt-4 space-y-3">
        {surveys.map((survey) => (
          <article
            key={survey.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-white px-4 py-3"
          >
            <p className="font-medium text-foreground">{survey.title}</p>
            <a
              href={survey.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-primary transition hover:border-primary"
            >
              Take survey
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function DiscussionsSection({ discussions }: { discussions: EventDiscussion[] }) {
  if (discussions.length === 0) return null;

  return (
    <section>
      <SectionTitle>Latest discussions</SectionTitle>
      <div className="mt-4 space-y-3">
        {discussions.map((discussion) => (
          <article key={discussion.id} className="rounded-lg border border-border bg-white px-4 py-3">
            <p className="font-heading font-semibold text-foreground">{discussion.title}</p>
            <p className="mt-1 text-xs text-muted">
              {discussion.author}
              {discussion.createdAt
                ? ` · ${new Date(discussion.createdAt).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}`
                : ""}
            </p>
            <p className="mt-2 text-sm text-muted">{discussion.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

type RoundtableDetailViewProps = {
  roundtable: Roundtable;
};

export function RoundtableDetailView({ roundtable }: RoundtableDetailViewProps) {
  const dateParts = parseDateParts(roundtable.date);
  const locationLabel =
    roundtable.mode === "Offline" ? roundtable.location : roundtable.platform;
  const statusLabel = roundtable.status === "upcoming" ? "Upcoming" : "Past";

  return (
    <div className="pb-10">
      <Link
        href="/roundtable/all-roundtables"
        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
      >
        &lt; Roundtables
      </Link>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4 border-b border-border pb-5">
        <h1 className="font-heading text-xl font-bold leading-tight text-foreground sm:text-2xl md:text-4xl">
          {roundtable.title}
        </h1>

        <div className="flex items-center gap-2 text-sm text-muted">
          <span>Status:</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <span
              className={`h-2 w-2 rounded-full ${
                roundtable.status === "upcoming" ? "bg-secondary text-primary" : "bg-muted text-on-dark"
              }`}
            />
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-8">
        <aside className="order-1 space-y-4 lg:order-2 lg:space-y-5 xl:space-y-6">
          <div className="overflow-hidden rounded-xl border border-border bg-white lg:sticky lg:top-24 xl:top-32">
            <img
              src={roundtable.image}
              alt={roundtable.title}
              className="aspect-[16/10] w-full object-cover sm:aspect-square lg:aspect-[4/3] xl:aspect-square"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4 xl:gap-6">
            {roundtable.registrations.length > 0 ? (
              <div className="rounded-lg border border-border bg-white px-3 py-4 text-center lg:col-span-1">
                <p className="font-heading text-2xl font-bold text-foreground">
                  {roundtable.registrations.length}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
                  Registrations
                </p>
              </div>
            ) : null}

            <div className="rounded-xl border border-border bg-white p-4 lg:col-span-1">
              {roundtable.status === "upcoming" ? (
                <Link
                  href="/roundtable/application-form"
                  className="btn-primary flex w-full justify-center !rounded-full"
                >
                  Apply Now
                </Link>
              ) : roundtable.recordingUrl ? (
                <a
                  href={roundtable.recordingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex w-full justify-center !rounded-full"
                >
                  Watch Recording
                </a>
              ) : (
                <EmptyBlock message="Recording will be shared soon." />
              )}
            </div>
          </div>

          <DiscussionsSection discussions={roundtable.discussions} />
        </aside>

        <div className="order-2 space-y-6 sm:space-y-8 lg:order-1">
          <section className="border-b border-border pb-8">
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
                <p className="mt-1 text-sm text-muted">{roundtable.time} (GMT+5:30)</p>
                <p className="mt-1 text-sm text-muted">{roundtable.day}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <div className="mt-0.5 text-muted">
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden>
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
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
            <SectionTitle>About this roundtable</SectionTitle>
            <p className="mt-4 text-muted">{roundtable.description}</p>
            <div className="mt-6 grid gap-3 rounded-2xl bg-surface-muted p-5 sm:grid-cols-2">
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
            </div>
          </section>

          <PeopleSection title="People" people={roundtable.people} />
          <PeopleSection title="Cohost" people={roundtable.cohosts} />
          <SponsorsSection sponsors={roundtable.sponsors} />
          <PartnersSection partners={roundtable.eventPartners} />
          <StartupsSection startups={roundtable.startups} />
          <MediaSection media={roundtable.media} />
          <SurveysSection surveys={roundtable.surveys} />

          {roundtable.status === "past" && roundtable.recordingUrl ? (
            <section>
              <SectionTitle>Recording</SectionTitle>
              <div className="mt-4 rounded-lg border border-border bg-white px-4 py-4">
                <p className="font-medium text-foreground">Watch the session recording</p>
                <a
                  href={roundtable.recordingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-4 inline-flex !rounded-full"
                >
                  Watch Recording
                </a>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
