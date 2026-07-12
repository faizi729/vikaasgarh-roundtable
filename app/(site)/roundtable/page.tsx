import Link from "next/link";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import { MetricItem } from "@/components/landing/metric-item";
import { PanelistCard } from "@/components/landing/panelist-card";
import { PartnersLogoWall } from "@/components/landing/partners-logo-wall";
import { RoundtableEventsSection } from "@/components/roundtable-events-section";
import {
  getPanelists,
  getPartners,
  getPastRoundtables,
  getUpcomingRoundtables,
  hasRoundtableEvents,
} from "@/lib/roundtables-data";

const faqs = [
  {
    question: "Who can apply for VikaasGarh Roundtable?",
    answer:
      "Students, founders, agencies, business and industry owners, professionals, and anyone building something of their own can apply.",
  },
  {
    question: "Is participation limited to Chhattisgarh?",
    answer:
      "The primary focus is Chhattisgarh participants, but relevant collaborators and experts from outside can be invited.",
  },
  {
    question: "Do I need a registered startup to pitch?",
    answer:
      "No. You can apply even at idea stage, as long as your concept and intent are clear.",
  },
  {
    question: "What happens during a roundtable session?",
    answer:
      "You pitch what you are building, receive structured feedback from panelists, participate in Q&A, and leave with clear next steps.",
  },
];

const formatPillars = [
  {
    step: "01",
    title: "Pitch & Present",
    description:
      "Present your idea, startup, or initiative in a focused roundtable setting built for clarity and honest feedback.",
  },
  {
    step: "02",
    title: "Expert Review",
    description:
      "Panelists and mentors review your pitch with practical guidance — similar to accelerator feedback loops at FI and Techstars.",
  },
  {
    step: "03",
    title: "Q&A & Direction",
    description:
      "Ask questions, explore gaps, and walk away with actionable next steps for product, growth, or fundraising.",
  },
  {
    step: "04",
    title: "Community & Visibility",
    description:
      "Join the VikaasGarh founder community and gain visibility through recordings, ecosystem partners, and follow-on support.",
  },
];

const founderPersonas = [
  {
    title: "Student Innovator",
    subtitle: "The First-Time Builder",
    description:
      "You have curiosity and an idea from campus or self-learning, but need structure, feedback, and a credible platform to start.",
  },
  {
    title: "Startup Founder",
    subtitle: "The Early-Stage Entrepreneur",
    description:
      "You are building a product or service and need mentor feedback, ecosystem access, and a path to your next milestone.",
  },
  {
    title: "Business Owner",
    subtitle: "The Growth Operator",
    description:
      "You run an agency, industry, or local business and want strategic direction to scale, digitize, or enter new markets.",
  },
];

const participationGroups = [
  "Students from Schools and Higher Education Institutions",
  "Startup Founders",
  "Agency, Business, and Industry Owners",
  "Professionals",
  "Anyone Planning, Working, Building, Running, or Growing Something of Their Own",
];

const aboutHighlights = [
  "Start-to-scale support for Chhattisgarh builders",
  "Structured pitch, review, and mentorship format",
  "Ecosystem partners from incubators and institutions",
  "Open to ideas, startups, and operating businesses",
];

export default async function RoundtablePage() {
  const [partners, panelists, upcomingEvents, pastEvents, showRoundtables] =
    await Promise.all([
      getPartners(),
      getPanelists(),
      getUpcomingRoundtables(),
      getPastRoundtables(),
      hasRoundtableEvents(),
    ]);

  const hasUpcoming = upcomingEvents.length > 0;
  const hasPast = pastEvents.length > 0;
  const totalEvents = upcomingEvents.length + pastEvents.length;

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero — Fi.co style: bold headline + dual CTA + metrics strip */}
      <section id="home" className="scroll-mt-28 sm:scroll-mt-32">
        <div className="relative min-h-[72dvh] overflow-hidden sm:vg-shell-header">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1800&q=80"
            alt="Roundtable discussion"
            className="animate-slow-zoom absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[rgba(0,12,64,0.82)]" />

          <div className="vg-container relative z-10 flex min-h-[72dvh] flex-col justify-center py-10 sm:vg-shell-header sm:py-14">
            <div className="max-w-3xl text-on-dark">
              <p className="animate-fade-up vg-badge">
                Chhattisgarh Innovation Ecosystem
              </p>
              <h1 className="animate-fade-up-delay-1 mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-on-dark sm:mt-6 sm:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                VikaasGarh Roundtable
              </h1>
              <p className="animate-fade-up-delay-2 mt-4 max-w-2xl text-base font-medium leading-relaxed text-on-dark-muted sm:mt-5 sm:text-lg">
                New founders start here. Go from idea to clear next steps with
                expert feedback and a structured path forward in Chhattisgarh&apos;s
                innovation ecosystem.
              </p>

              <div className="animate-fade-up-delay-2 mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link
                  href="/roundtable/application-form"
                  className="btn-primary-on-dark flex w-full justify-center sm:w-auto"
                >
                  Apply Now
                </Link>
                {showRoundtables ? (
                  <Link
                    href="/roundtable/all-roundtables"
                    className="btn-secondary flex w-full justify-center sm:w-auto"
                  >
                    View Roundtables
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="border-y border-border bg-white py-6 sm:py-10">
          <div className="vg-container grid grid-cols-2 gap-4 sm:gap-8 md:grid-cols-4">
            <MetricItem value={`${partners.length}+`} label="Partners" />
            <MetricItem value={`${panelists.length}+`} label="Panelists" />
            <MetricItem
              value={totalEvents > 0 ? `${totalEvents}+` : "—"}
              label="Roundtables"
            />
            <MetricItem value="100%" label="Chhattisgarh Focus" sublabel="Open ecosystem" />
          </div>
        </div>
      </section>

      {/* About — 500 Global + SINE style: split content + highlight panel */}
      <section id="about" className="scroll-mt-28 sm:scroll-mt-32 bg-white vg-section">
        <div className="vg-container">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-16">
            <div>
              <span className="vg-badge vg-badge-light">About VikaasGarh</span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold text-foreground sm:mt-6 sm:text-3xl md:text-4xl">
                Startup growth for today&apos;s founders in Chhattisgarh
              </h2>
              <div className="mt-6 space-y-4 text-base text-muted">
                <p>
                  VikaasGarh Roundtable is a focused setting created for people in
                  Chhattisgarh who are planning, building, running, or growing
                  something of their own — an idea, startup, business, agency, or
                  initiative.
                </p>
                <p>
                  Inspired by incubation models at SINE IIT Bombay, T-Hub
                  Hyderabad, and global accelerators like Founder Institute and
                  Techstars, we provide structured feedback when founders need it
                  most — at the earliest stages.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-primary/15 bg-background-dark text-on-dark shadow-md">
              <div className="border-b border-border-dark px-6 py-5 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                  Start to Scale
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold">
                  Built for builders at every stage
                </h3>
              </div>
              <ul className="space-y-4 px-6 py-6 sm:px-8 sm:py-8">
                {aboutHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-on-dark-muted">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="border-t border-border-dark px-6 py-5 sm:px-8">
                <Link
                  href="/roundtable/application-form"
                  className="btn-primary-on-dark inline-flex w-full justify-center !text-sm sm:w-auto"
                >
                  Start Your Journey
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners — Fi.co "Trusted by" logo wall */}
      <section id="partners" className="scroll-mt-28 sm:scroll-mt-32 bg-surface-muted vg-section">
        <div className="vg-container text-center">
          <span className="vg-badge vg-badge-light">Ecosystem Partners</span>
          <h2 className="mt-6 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
            Trusted by world-class organizations
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            VikaasGarh Roundtable collaborates with incubators, institutions, and
            ecosystem enablers across India.
          </p>
          <PartnersLogoWall partners={partners} />
        </div>
      </section>

      {/* Events — Fi.co free events list style */}
      {hasUpcoming || hasPast ? (
        <section id="events" className="scroll-mt-28 sm:scroll-mt-32">
          {hasUpcoming ? (
            <RoundtableEventsSection
              title="Upcoming Roundtables"
              description="Apply for the next sessions and get expert feedback on what you are building."
              events={upcomingEvents}
              viewAllHref="/roundtable/all-roundtables?status=upcoming"
              className="bg-white"
              layout="list"
            />
          ) : null}

          {hasPast ? (
            <RoundtableEventsSection
              title="Past Roundtables"
              description="Catch up on previous sessions and watch recordings from past roundtables."
              events={pastEvents}
              viewAllHref="/roundtable/all-roundtables?status=past"
              className="bg-surface-muted"
              layout="list"
            />
          ) : null}
        </section>
      ) : null}

      {/* Format — 500 Global "How we help founders" pillar grid */}
      <section id="roundtables" className="scroll-mt-28 sm:scroll-mt-32 bg-white vg-section">
        <div className="vg-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="vg-badge vg-badge-light">Session Format</span>
            <h2 className="mt-6 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
              How VikaasGarh helps founders build and scale
            </h2>
            <p className="mt-4 text-muted">
              Founder-first programming with mentorship, exposure, and community —
              designed like leading global accelerator experiences.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
            {formatPillars.map((pillar) => (
              <article key={pillar.step} className="vg-persona-card h-full">
                <span className="vg-feature-icon">{pillar.step}</span>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Participate — Fi.co founder persona cards + audience list */}
      <section id="participate" className="scroll-mt-28 sm:scroll-mt-32 bg-surface-muted vg-section">
        <div className="vg-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="vg-badge vg-badge-light">Who It&apos;s For</span>
            <h2 className="mt-6 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
              Great founders start here
            </h2>
            <p className="mt-4 text-muted">
              Whether you are a student, solo founder, or business operator — we
              give you the platform and feedback to move forward.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {founderPersonas.map((persona) => (
              <article
                key={persona.title}
                className="vg-persona-card border-primary/10 bg-white"
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                  {persona.subtitle}
                </p>
                <h3 className="mt-3 font-heading text-2xl font-bold text-foreground">
                  {persona.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {persona.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-white p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-foreground">
              Open to all builder profiles
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {participationGroups.map((group, index) => (
                <div
                  key={group}
                  className="flex items-start gap-3 rounded-xl bg-surface-muted px-4 py-3"
                >
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-secondary text-xs font-extrabold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm font-semibold leading-6 text-foreground/90">
                    {group}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Panelists — Techstars / T-Hub mentor grid */}
      <section id="panelists" className="scroll-mt-28 sm:scroll-mt-32 bg-white vg-section">
        <div className="vg-container">
          <div className="max-w-2xl">
            <span className="vg-badge vg-badge-light">Mentors & Panelists</span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold text-foreground sm:mt-6 sm:text-3xl lg:text-3xl xl:text-4xl">
              Meet our panelists
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              Entrepreneurs, investors, and ecosystem leaders providing
              constant feedback when you need it most.
            </p>
          </div>

          <div className="panelists-grid mt-8 lg:mt-10">
            {panelists.map((panelist) => (
              <PanelistCard key={panelist.id} panelist={panelist} />
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA — Fi.co "Stop Planning. Start Building." */}
      <section id="apply" className="scroll-mt-28 sm:scroll-mt-32 bg-white vg-section">
        <div className="vg-container text-center">
          <h2 className="font-heading text-3xl font-extrabold text-foreground sm:text-5xl">
            Stop Planning. Start Building.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-muted">
            Join founders who turned their ideas into momentum. You bring the
            vision — VikaasGarh Roundtable brings the platform, mentors, and
            feedback.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center">
            <Link href="/roundtable/application-form" className="btn-primary flex w-full justify-center sm:w-auto">
              Apply Now
            </Link>
            {showRoundtables ? (
              <Link href="/roundtable#events" className="btn-outline flex w-full justify-center sm:w-auto">
                View Events
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* FAQ — Fi.co accordion */}
      <section id="faq" className="scroll-mt-28 sm:scroll-mt-32 bg-background-dark vg-section text-on-dark">
        <div className="vg-container max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-extrabold text-on-dark sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-on-dark-muted">
            Common questions about applying and participating in VikaasGarh Roundtable.
          </p>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Contact — T-Hub style contact tiles */}
      <section id="contact" className="scroll-mt-28 sm:scroll-mt-32 bg-surface-muted vg-section">
        <div className="vg-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="vg-badge vg-badge-light">Get In Touch</span>
            <h2 className="mt-6 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
              Build your startup with VikaasGarh
            </h2>
            <p className="mt-4 text-muted">
              Reach out for participation, panel nominations, ecosystem
              partnerships, and event collaboration opportunities.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-2xl border border-border bg-white p-6 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                Email
              </p>
              <a
                href="mailto:roundtable@vikaasgarh.in"
                className="mt-3 block break-all font-heading text-base font-bold text-foreground hover:text-primary sm:text-lg"
              >
                roundtable@vikaasgarh.in
              </a>
              <p className="mt-2 text-sm text-muted">
                Applications, partner inquiries, and panel invites.
              </p>
            </article>

            <article className="rounded-2xl border border-border bg-white p-6 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                Phone
              </p>
              <a
                href="tel:+916264381638"
                className="mt-3 block font-heading text-lg font-bold text-foreground hover:text-primary"
              >
                +91 62643 81638
              </a>
              <p className="mt-2 text-sm text-muted">
                Chhattisgarh startup ecosystem support desk.
              </p>
            </article>

            <article className="rounded-2xl border border-border bg-white p-6 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                Office Hours
              </p>
              <p className="mt-3 font-heading text-lg font-bold text-foreground">
                Mon – Fri, 10:00 AM – 5:30 PM
              </p>
              <p className="mt-2 text-sm text-muted">
                IST · Raipur and virtual sessions
              </p>
            </article>
          </div>

          <div className="mt-8 flex justify-center px-2">
            <Link href="/roundtable/application-form" className="btn-primary flex w-full max-w-sm justify-center sm:w-auto">
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
