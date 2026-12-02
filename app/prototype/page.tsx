import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import "./prototype.css";

export const metadata: Metadata = {
  title: "Livanta — Investor Presentation",
  description:
    "Livanta: one person, one account, multiple roles, one connected life. A whole-life management platform for responsibilities, deadlines and the things that keep life running. Investor presentation.",
};

// Status badge labels used consistently across the presentation so every claim
// is traceable to its implementation state.
// A = Available and verified in the current application
// P = Partially implemented
// D = Approved product direction (not yet built)
// F = Proposed future capability (not approved for implementation)
const STATUS = {
  AVAILABLE: { label: "Available now", tone: "ok" },
  PARTIAL: { label: "Partially implemented", tone: "warn" },
  DIRECTION: { label: "Approved direction", tone: "info" },
  PROPOSED: { label: "Proposed future", tone: "line" },
};

const SHOTS: { file: string; title: string; blurb: string }[] = [
  {
    file: "welcome",
    title: "Welcome & onboarding",
    blurb:
      "Wordmark, language picker (English, Hausa, Yoruba, Igbo), sign-in path, and the one-tap demo shortcut.",
  },
  {
    file: "value-prop",
    title: "Value proposition",
    blurb:
      "Know what needs attention · Take action with confidence · Everything in one place.",
  },
  {
    file: "home",
    title: "Home — daily status",
    blurb:
      "Urgency reading (urgent / important / on-track), needs-attention list, coming-soon dates, quick add and life areas.",
  },
  {
    file: "quick-add",
    title: "Quick add",
    blurb:
      "Capture a responsibility in seconds: name, category, kind, amount, date and recurrence.",
  },
  {
    file: "life",
    title: "Life hub",
    blurb:
      "Life areas with live counts, search, category and status filters, plus trusted service providers.",
  },
  {
    file: "detail",
    title: "Thing detail",
    blurb:
      "Full record: amount, due date, notes, provider — with mark handled, edit and delete.",
  },
  {
    file: "module-documents",
    title: "Documents module",
    blurb:
      "Drill into a single life area with its own header, list and actions.",
  },
  {
    file: "alerts",
    title: "Alerts triage",
    blurb:
      "Filter chips, then needs attention / coming up / completed. Dismiss or review each alert.",
  },
  {
    file: "calendar",
    title: "Calendar",
    blurb:
      "Month grid with due-day dots, day agenda and the upcoming list.",
  },
  {
    file: "profile",
    title: "Profile",
    blurb:
      "Account, security, language, notifications, export, help and legal.",
  },
];

const LIFE_ROLES: {
  name: string;
  examples: string[];
  areas: string[];
}[] = [
  {
    name: "Parent",
    examples: ["School fees", "Child appointments", "Birthdays", "Family tasks"],
    areas: ["Family", "Education", "Money"],
  },
  {
    name: "Student",
    examples: ["Assignment deadlines", "Exam dates", "Tuition", "Study plan"],
    areas: ["Education", "Personal", "Money"],
  },
  {
    name: "Freelancer",
    examples: ["Client invoices", "Project deadlines", "Tax dates", "Revenue tracking"],
    areas: ["Business", "Finance", "Career"],
  },
  {
    name: "Employee",
    examples: ["Pay dates", "Benefits enrolment", "Certification expiry", "Performance review"],
    areas: ["Career", "Personal", "Money"],
  },
  {
    name: "Entrepreneur",
    examples: ["Business registration", "VAT filing", "Supplier dates", "Licence renewal"],
    areas: ["Business", "Finance", "Documents"],
  },
  {
    name: "Professional",
    examples: ["Licence renewal", "CPD credits", "Insurance", "Professional dues"],
    areas: ["Career", "Documents", "Finance"],
  },
  {
    name: "Caregiver",
    examples: ["Medical appointments", "Medication schedules", "Care plans", "Family coordination"],
    areas: ["Family", "Personal", "Health"],
  },
];

const LIFE_AREAS: {
  name: string;
  description: string;
  examples: string[];
  status: keyof typeof STATUS;
}[] = [
  {
    name: "Personal",
    description: "Your own responsibilities, dates and upkeep.",
    examples: ["Licence renewal", "Passport expiry", "Personal goals"],
    status: "AVAILABLE",
  },
  {
    name: "Family",
    description: "Household and shared family responsibilities.",
    examples: ["School fees", "Birthdays", "Family appointments"],
    status: "PARTIAL",
  },
  {
    name: "Education",
    description: "Academic dates, assignments and study commitments.",
    examples: ["Tuition due", "Exam dates", "Assignment deadlines"],
    status: "DIRECTION",
  },
  {
    name: "Career",
    description: "Employment dates, certifications and professional upkeep.",
    examples: ["Certification expiry", "Performance review", "Pay dates"],
    status: "DIRECTION",
  },
  {
    name: "Business",
    description: "Freelance and small-business obligations.",
    examples: ["Client invoices", "Tax filing", "Licence renewal"],
    status: "DIRECTION",
  },
  {
    name: "Finance",
    description: "Bills, subscriptions and upcoming financial commitments.",
    examples: ["Rent", "Electricity", "Internet subscription", "Insurance"],
    status: "PARTIAL",
  },
];

const PROBLEM_STATS: {
  label: string;
  value: string;
  note: string;
}[] = [
  {
    label: "Places life admin lives",
    value: "12+",
    note: "WhatsApp, SMS, email, bank apps, paper receipts, notebooks, calendars, memory.",
  },
  {
    label: "Cost of a missed date",
    value: "High",
    note: "Forgotten renewal → missed deadline → penalty → emergency expense.",
  },
  {
    label: "Items one person tracks",
    value: "Dozens",
    note: "Rent, bills, school fees, insurance, vehicle service, documents, licences.",
  },
];

export default function PrototypePage() {
  return (
    <main className="proto">
      <nav className="proto__nav">
        <Link className="proto__logo" href="/landing/">
          Livanta
        </Link>
        <div className="proto__navlinks">
          <Link href="#hero">Overview</Link>
          <Link href="#problem">The problem</Link>
          <Link href="#solution">Our solution</Link>
          <Link href="#roles">Life roles</Link>
          <Link href="#myday">My Day</Link>
          <Link href="#areas">Life areas</Link>
          <Link href="#intelligence">Intelligence</Link>
          <Link href="#product">Product experience</Link>
          <Link href="#tech">Technology</Link>
          <Link href="#model">Business model</Link>
          <Link href="#roadmap">Roadmap</Link>
          <Link href="#closing">Closing</Link>
        </div>
        <Link className="proto__navbtn" href="/">
          Open the live app
        </Link>
      </nav>

      {/* 1. HERO */}
      <section id="hero" className="proto__hero">
        <div className="proto__hero__content">
          <p className="proto__eyebrow">Investor presentation · Livanta</p>
          <h1 className="proto__hero__title">
            <span className="proto__hero__title__line">One Person.</span>
            <span className="proto__hero__title__line">One Account.</span>
            <span className="proto__hero__title__line">Multiple Roles.</span>
            <span className="proto__hero__title__line">One Connected Life.</span>
          </h1>
          <p className="proto__hero__promise">
            Know what needs attention. Know what&rsquo;s coming. Stay ahead.
          </p>
          <p className="proto__hero__sub">
            Livanta is a whole-life management platform that connects the
            responsibilities of the different roles a person occupies &mdash;
            parent, student, freelancer, employee, entrepreneur, professional,
            caregiver &mdash; under a single account. No separate accounts. No
            extra permissions. One connected life.
          </p>
          <div className="proto__hero__actions">
            <Link className="proto__btn" href="/">
              Open the live app
            </Link>
            <Link className="proto__btn proto__btn--ghost" href="#product">
              See the application
            </Link>
          </div>
          <div className="proto__hero__badge">
            <span className="proto__badge__dot" aria-hidden="true" />
            Beta · Invite-only · Local-first · Offline capable
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section id="problem" className="proto__section">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">The problem</p>
            <h2 className="proto__h2">Responsibilities are scattered across twelve places</h2>
            <p className="proto__lede">
              Rent, school fees, electricity, vehicle insurance, passport expiry,
              generator servicing, subscriptions &mdash; a person&rsquo;s
              responsibilities live in WhatsApp, SMS, email, bank apps, paper
              receipts, notebooks, calendars and memory. Nothing connects them.
            </p>
          </div>
          <div className="proto__grid proto__grid--stats">
            {PROBLEM_STATS.map((s) => (
              <div className="proto__statcard" key={s.label}>
                <b className="proto__stat__value">{s.value}</b>
                <span className="proto__stat__label">{s.label}</span>
                <span className="proto__stat__note">{s.note}</span>
              </div>
            ))}
          </div>
          <div className="proto__problem__impact">
            <p className="proto__problem__impact__title">The cost of disconnection</p>
            <ul className="proto__problem__list">
              <li>Forgotten renewal → missed deadline → penalty → emergency expense.</li>
              <li>Dates held in memory, not in a system anyone can act on.</li>
              <li>No single view of what needs attention this week.</li>
              <li>No warning before a responsibility becomes urgent.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. THE OPPORTUNITY */}
      <section id="opportunity" className="proto__section proto__section--tint">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">The opportunity</p>
            <h2 className="proto__h2">People manage interconnected lives, not isolated tasks</h2>
            <p className="proto__lede">
              One person is simultaneously a parent, a student, a freelancer,
              an employee, an entrepreneur, a professional, a caregiver. Their
              responsibilities overlap, compete for attention and belong in one
              connected system &mdash; not separate apps for each role.
            </p>
          </div>
          <div className="proto__opportunity__diagram">
            <div className="proto__diagram__center">
              <span className="proto__diagram__mark" aria-hidden="true">L</span>
              <span className="proto__diagram__label">One account</span>
            </div>
            <div className="proto__diagram__ring">
              {LIFE_ROLES.map((r) => (
                <div className="proto__diagram__role" key={r.name}>
                  <b>{r.name}</b>
                  <span>{r.examples.join(" · ")}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="proto__note">
            Life roles are a personalisation layer. They activate relevant
            features and workspaces &mdash; they are not system permissions and
            they do not create separate accounts.
          </p>
        </div>
      </section>

      {/* 4. OUR SOLUTION */}
      <section id="solution" className="proto__section">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Our solution</p>
            <h2 className="proto__h2">One connected whole-life management platform</h2>
            <p className="proto__lede">
              Livanta captures every responsibility, monitors dates and
              recurrences, and surfaces what needs attention before it becomes
              urgent &mdash; all on one account, on the device, works offline.
            </p>
          </div>
          <div className="proto__grid proto__grid--3">
            {[
              {
                title: "Capture",
                body: "Add a responsibility in seconds &mdash; name, category, date, amount, recurrence.",
              },
              {
                title: "Monitor",
                body: "A risk engine derives urgency (overdue, expiring, approaching, recurring) from every entry.",
              },
              {
                title: "Anticipate",
                body: "Alerts surface what needs attention this week and what&rsquo;s coming next month.",
              },
              {
                title: "Act",
                body: "Mark handled, edit, or delete from any screen. Changes sync across life areas instantly.",
              },
              {
                title: "Protect",
                body: "Local-first storage. Records stay on the device. No tracking, no analytics.",
              },
            ].map((c) => (
              <article className="proto__card" key={c.title}>
                <h3 className="proto__card__title">{c.title}</h3>
                <p className="proto__card__body">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MULTIPLE LIFE ROLES */}
      <section id="roles" className="proto__section proto__section--tint">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Multiple life roles</p>
            <h2 className="proto__h2">One person, many roles &mdash; one account</h2>
            <p className="proto__lede">
              A single Livanta account holds every role a person occupies.
              Responsibilities from parenting, study, work, business and
              caregiving coexist in one connected life &mdash; filterable by
              role, never split into separate accounts.
            </p>
          </div>
          <div className="proto__roles__grid">
            {LIFE_ROLES.map((r) => (
              <article className="proto__rolecard" key={r.name}>
                <h3 className="proto__rolecard__title">{r.name}</h3>
                <ul className="proto__rolecard__examples">
                  {r.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <p className="proto__rolecard__areas">
                  Life areas: {r.areas.join(" · ")}
                </p>
              </article>
            ))}
          </div>
          <div className="proto__callout">
            <p className="proto__callout__title">Personalisation, not permission</p>
            <p className="proto__callout__body">
              Selecting a life role activates relevant features and workspaces.
              It does not grant additional system access. Access control remains
              governed by a single authenticated account scope &mdash; one
              person, one account.
            </p>
          </div>
        </div>
      </section>

      {/* 6. MY DAY */}
      <section id="myday" className="proto__section">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">My Day · {STATUS.DIRECTION.label}</p>
            <h2 className="proto__h2">The unified daily view</h2>
            <p className="proto__lede">
              My Day is the central daily experience that connects tasks,
              responsibilities, appointments, deadlines, reminders and
              priorities across every active life role &mdash; in one place.
            </p>
          </div>
          <div className="proto__grid proto__grid--2">
            <div className="proto__card">
              <h3 className="proto__card__title">What My Day shows</h3>
              <ul className="proto__feature__list">
                <li>Tasks and responsibilities due today</li>
                <li>Appointments and deadlines across life roles</li>
                <li>Upcoming reminders and expiring documents</li>
                <li>Priorities and realistic scheduling suggestions</li>
                <li>Daily and weekly summaries</li>
                <li>Cross-role conflict detection (overlapping commitments)</li>
              </ul>
            </div>
            <div className="proto__card proto__card--status">
              <h3 className="proto__card__title">Implementation status</h3>
              <p className="proto__status__line">
                <span className="proto__status__dot proto__status__dot--info" />
                Approved product direction
              </p>
              <p className="proto__status__sub">
                My Day is approved as the central daily experience. The concrete
                aggregation path from Things, alerts and calendar into My Day,
                plus conflict detection and per-life-role filtering, is proposed
                and not yet built.
              </p>
              <p className="proto__note">
                Not yet implemented in the current application. Do not treat
                this as a live feature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONNECTED LIFE AREAS */}
      <section id="areas" className="proto__section proto__section--tint">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Connected life areas</p>
            <h2 className="proto__h2">Responsibilities organised by life area</h2>
            <p className="proto__lede">
              Seven life areas hold related responsibilities under one account.
              Implementation status varies &mdash; each card is labelled
              honestly.
            </p>
          </div>
          <div className="proto__areas__grid">
            {LIFE_AREAS.map((a) => (
              <article
                className={`proto__areacard proto__areacard--${a.status}`}
                key={a.name}
              >
                <div className="proto__areacard__head">
                  <h3 className="proto__areacard__title">{a.name}</h3>
                  <span className={`proto__badge proto__badge--${a.status === "AVAILABLE" ? "ok" : a.status === "PARTIAL" ? "warn" : "info"}`}>
                    {STATUS[a.status as keyof typeof STATUS].label}
                  </span>
                </div>
                <p className="proto__areacard__body">{a.description}</p>
                <ul className="proto__areacard__examples">
                  {a.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="proto__legend">
            <span className="proto__legend__dot proto__legend__dot--ok" />
            <span>Available now</span>
            <span className="proto__legend__dot proto__legend__dot--warn" />
            <span>Partially implemented</span>
            <span className="proto__legend__dot proto__legend__dot--info" />
            <span>Approved direction</span>
          </div>
        </div>
      </section>

      {/* 8. PROACTIVE INTELLIGENCE */}
      <section id="intelligence" className="proto__section">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Proactive intelligence · {STATUS.DIRECTION.label}</p>
            <h2 className="proto__h2">Anticipate before problems become urgent</h2>
            <p className="proto__lede">
              Livanta does not just record dates &mdash; it derives urgency from
              them. Overdue, expiring, approaching and recurring items surface
              automatically, with lead-time warnings before a responsibility
              becomes an emergency.
            </p>
          </div>
          <div className="proto__grid proto__grid--3">
            {[
              {
                title: "Derived urgency",
                body: "Every entry is classified urgent / important / upcoming / routine by the local risk engine.",
              },
              {
                title: "Lead-time warnings",
                body: "Alerts fire days or weeks before a deadline &mdash; not on the day it is missed.",
              },
              {
                title: "Cross-life awareness",
                body: "Competing commitments surface together so nothing is surprised by a busy week.",
              },
            ].map((c) => (
              <article className="proto__card" key={c.title}>
                <h3 className="proto__card__title">{c.title}</h3>
                <p className="proto__card__body">{c.body}</p>
              </article>
            ))}
          </div>
          <div className="proto__callout">
            <p className="proto__callout__title">Status: Approved direction, partially live</p>
            <p className="proto__callout__body">
              The risk engine and urgency derivation are implemented for the
              current Things model (bills, documents, vehicles, assets).
              Expansion to the full set of life areas is approved direction and
              is proposed for the next development phase.
            </p>
          </div>
        </div>
      </section>

      {/* 9. CENTRAL LIVANTA AI */}
      <section id="ai" className="proto__section proto__section--tint">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Central Livanta AI · {STATUS.PROPOSED.label}</p>
            <h2 className="proto__h2">One assistant, specialist capabilities across life areas</h2>
            <p className="proto__lede">
              A single Livanta AI assistant with specialist capabilities for
              personal, academic, career, business, family, finance and
              productivity &mdash; recommending, never deciding.
            </p>
          </div>
          <div className="proto__grid proto__grid--3">
            {[
              {
                title: "Personal assistant",
                body: "Organise and prioritise what is on your plate, across every life role.",
              },
              {
                title: "Diary & planning",
                body: "Help with tasks, appointments, contextual reminders and recommendations.",
              },
              {
                title: "Career & business",
                body: "Job-search organisation, application tracking, invoice and revenue support.",
              },
            ].map((c) => (
              <article className="proto__card" key={c.title}>
                <h3 className="proto__card__title">{c.title}</h3>
                <p className="proto__card__body">{c.body}</p>
              </article>
            ))}
          </div>
          <div className="proto__callout proto__callout--caution">
            <p className="proto__callout__title">Status: Proposed future capability &mdash; not live</p>
            <p className="proto__callout__body">
              AI safety boundaries are approved (user approval for consequential
              actions, no autonomous transactions or communications, no
              independent medical diagnosis). No AI assistant has been built.
              This is a proposed future capability, not a current feature.
            </p>
          </div>
        </div>
      </section>

      {/* 10. PRODUCT EXPERIENCE */}
      <section id="product" className="proto__section">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Product experience</p>
            <h2 className="proto__h2">Genuine screenshots from the working application</h2>
            <p className="proto__lede">
              Every screenshot below is captured from the actual Livanta
              application running with demo data. Nothing here is a generic
              mockup.
            </p>
          </div>
          <div className="proto__shots">
            {SHOTS.map((s) => (
              <figure className="proto__shot" key={s.file}>
                <a href={`/prototype/${s.file}.png`} target="_blank" rel="noreferrer">
                  <Image
                    src={`/prototype/${s.file}.png`}
                    alt={`Livanta screen — ${s.title}`}
                    width={780}
                    height={1688}
                    loading="lazy"
                    className="proto__shot__img"
                  />
                </a>
                <figcaption>
                  <b>{s.title}</b>
                  <span>{s.blurb}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="proto__note">
            Captured at 390×844 (@2x) from the current build. Onboarding steps,
            the sign-in sheet and empty states are reachable in the app but not
            captured here.
          </p>
        </div>
      </section>

      {/* 11. TECHNOLOGY & DIFFERENTIATION */}
      <section id="tech" className="proto__section proto__section--tint">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Technology &amp; differentiation</p>
            <h2 className="proto__h2">Local-first, private, mobile-first</h2>
            <p className="proto__lede">
              Livanta is built to work on weak connections and to keep data
              where it belongs &mdash; on the user&rsquo;s device.
            </p>
          </div>
          <div className="proto__grid proto__grid--4">
            {[
              {
                title: "Local-first",
                body: "IndexedDB storage on the device. Core features work without a network connection.",
                status: "AVAILABLE",
              },
              {
                title: "Offline capable",
                body: "Service worker caches the shell. Every feature works with the network off once signed in.",
                status: "AVAILABLE",
              },
              {
                title: "Private by design",
                body: "No cookies, no analytics, no third-party tracking. Records stay on the device where they were entered.",
                status: "AVAILABLE",
              },
              {
                title: "Account security",
                body: "Compulsory, fail-closed authentication. One account scope per user; no anonymous access.",
                status: "AVAILABLE",
              },
              {
                title: "Mobile-first PWA",
                body: "Installable progressive web app plus signed Android APK. Built for a phone held in one hand.",
                status: "AVAILABLE",
              },
              {
                title: "Four languages",
                body: "English, Hausa, Yoruba and Igbo. Translated and resumable onboarding.",
                status: "AVAILABLE",
              },
              {
                title: "Data portability",
                body: "JSON export and import from the Profile tab. You own your data and can take it with you.",
                status: "AVAILABLE",
              },
              {
                title: "Cloud sync off",
                body: "Sync and backup are disabled by default. Opt-in only, with security and privacy review first.",
                status: "AVAILABLE",
              },
            ].map((t) => (
              <article className="proto__techcard" key={t.title}>
                <h3 className="proto__techcard__title">{t.title}</h3>
                <p className="proto__techcard__body">{t.body}</p>
                <span className={`proto__techcard__badge proto__techcard__badge--ok`}>
                  {STATUS[t.status as keyof typeof STATUS].label}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. BUSINESS MODEL */}
      <section id="model" className="proto__section">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Business model · Proposed direction</p>
            <h2 className="proto__h2">Free in beta, paid tiers proposed</h2>
            <p className="proto__lede">
              The existing free/paid subscription direction is presented as a
              proposed model. Billing is not live and no payment rails are
              activated.
            </p>
          </div>
          <div className="proto__grid proto__grid--3">
            <article className="proto__card proto__card--plan">
              <h3 className="proto__card__title">Livanta Free</h3>
              <p className="proto__card__body">
                Core life management: responsibilities, alerts, calendar,
                documents, life areas, export. Free during beta.
              </p>
              <p className="proto__plan__status">
                <span className="proto__badge proto__badge--ok">Available now</span>
              </p>
            </article>
            <article className="proto__card proto__card--plan">
              <h3 className="proto__card__title">Livanta Plus (proposed)</h3>
              <p className="proto__card__body">
                Unlimited items, AI assistant, advanced risk intelligence,
                household sharing, receipt scanning, warranty management.
              </p>
              <p className="proto__plan__status">
                <span className="proto__badge proto__badge--info">Approved direction</span>
              </p>
            </article>
            <article className="proto__card proto__card--plan">
              <h3 className="proto__card__title">Marketplace (proposed)</h3>
              <p className="proto__card__body">
                Commission from verified service bookings (plumbers,
                electricians, mechanics) &mdash; clearly identified.
              </p>
              <p className="proto__plan__status">
                <span className="proto__badge proto__badge--line">Proposed future</span>
              </p>
            </article>
          </div>
          <div className="proto__callout proto__callout--caution">
            <p className="proto__callout__title">Honest status: billing is not live</p>
            <p className="proto__callout__body">
              No subscription, no payments, no checkout and no Paystack
              integration is activated. Livanta is free during the beta with
              nothing to cancel. The paid tiers above are a proposed direction,
              not an operational product.
            </p>
          </div>
        </div>
      </section>

      {/* 13. ROADMAP */}
      <section id="roadmap" className="proto__section proto__section--tint">
        <div className="proto__wrap">
          <div className="proto__head">
            <p className="proto__eyebrow">Roadmap</p>
            <h2 className="proto__h2">From core to connected life</h2>
            <p className="proto__lede">
              Honest status labels on every stage. Nothing is described as
              available before it works.
            </p>
          </div>
          <div className="proto__roadmap__lane">
            <div className="proto__roadmap__stage proto__roadmap__stage--now">
              <span className="proto__badge proto__badge--ok">Available now</span>
              <h3 className="proto__roadmap__stage__title">v0.1 — Core (shipped)</h3>
              <ul className="proto__roadmap__list">
                <li>Local-first things, alerts, calendar, life hub</li>
                <li>Quick add, detail, edit, derived priorities</li>
                <li>Five-tab shell with onboarding</li>
                <li>Demo mode with seeded household data</li>
                <li>Four languages, providers with call/WhatsApp</li>
                <li>JSON export/import, delete-all, PWA offline, signed APK</li>
                <li>Calendar-correct recurrence; local Android reminders</li>
                <li>No tracking, CSP enforced, compulsory authentication</li>
              </ul>
            </div>
            <div className="proto__roadmap__stage">
              <span className="proto__badge proto__badge--info">Approved direction</span>
              <h3 className="proto__roadmap__stage__title">v0.2–0.3 — Connected roles</h3>
              <ul className="proto__roadmap__list">
                <li>Multi-life-role personalisation model</li>
                <li>My Day unified daily experience</li>
                <li>Expanded life areas: education, career, business</li>
                <li>Optional accounts &amp; sync (opt-in, fail-open cache)</li>
                <li>Push / email reminder channels</li>
                <li>Alert snooze and custom rules</li>
              </ul>
            </div>
            <div className="proto__roadmap__stage">
              <span className="proto__badge proto__badge--line">Proposed future</span>
              <h3 className="proto__roadmap__stage__title">v1.x — Intelligence &amp; cloud</h3>
              <ul className="proto__roadmap__list">
                <li>Central Livanta AI with specialist capabilities</li>
                <li>Proactive intelligence across life areas</li>
                <li>Cloud sync and backup (opt-in, security-reviewed)</li>
                <li>Payment rails (Paystack ready, not enabled)</li>
                <li>Document photos (dates only, never ID numbers)</li>
                <li>iOS build; richer provider ratings</li>
              </ul>
            </div>
          </div>
          <p className="proto__note">
            Sequencing principle: ship trust first (local, private, exportable),
            sync second (opt-in only), money third &mdash; never by carving up
            the free tier after people depend on it.
          </p>
        </div>
      </section>

      {/* 14. CLOSING */}
      <section id="closing" className="proto__section proto__hero proto__hero--closing">
        <div className="proto__hero__content">
          <h2 className="proto__hero__title proto__hero__title--closing">
            Make everyday life easier to organise and anticipate
          </h2>
          <p className="proto__hero__promise">
            One person. One account. Multiple roles. One connected life.
          </p>
          <p className="proto__hero__sub">
            Livanta connects the responsibilities of the different roles a
            person occupies &mdash; parent, student, freelancer, employee,
            entrepreneur, professional, caregiver &mdash; under a single
            account, and warns before a responsibility becomes urgent.
          </p>
          <div className="proto__hero__actions">
            <Link className="proto__btn" href="/">
              Open the live app
            </Link>
            <Link className="proto__btn proto__btn--ghost" href="/privacy/">
              Privacy policy
            </Link>
          </div>
        </div>
      </section>

      <footer className="proto__foot">
        Prepared by Temitope Adekunle · Livanta · beta, invite-only ·
        This presentation accompanies the working prototype.
        <span className="proto__foot__sep">·</span>
        <Link href="/privacy/">Privacy policy (draft)</Link>
        <span className="proto__foot__sep">·</span>
        <Link href="/terms/">Terms (draft)</Link>
        <p className="proto__foot__fine">
          &copy; {new Date().getUTCFullYear()} Livanta. Built in Nigeria. Live
          at livanta.folababy02.workers.dev
        </p>
      </footer>
    </main>
  );
}
