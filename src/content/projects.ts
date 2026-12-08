/**
 * Project catalogue. Add a project by appending an object here;
 * the home grid and /projects/[slug] pages are generated from it.
 * A project with status "research" has nothing to open yet, so it is
 * listed as one line under the grid instead of as a card.
 */
export type ProjectCategory = "websites" | "apps" | "automation" | "experiments";

export type ProjectStatus = "live" | "beta" | "pre-launch" | "research";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  /** What it is, shown under the name on the home page: "Client website", "My own product". */
  kind: string;
  /** One line in plain words for the home page card. Write it for someone who does not code. */
  plain: string;
  /** Screenshot for the home page card: a 1280×720 file in public/projects/, with a description for people who cannot see it. */
  image?: {
    src: string;
    alt: string;
  };
  /** One technical line, shown at the top of the write-up page. Keep under ~20 words. */
  description: string;
  /** Short tag list for the write-up page (3-4 max). */
  tags: readonly string[];
  /** Full stack list for the case-study page. */
  stack: readonly string[];
  status: ProjectStatus;
  year: string;
  links?: {
    live?: string;
    repo?: string;
  };
  /** Case-study body. */
  summary: string;
  problem: string;
  solution: string;
  highlights: readonly string[];
}

export const categoryOrder: readonly ProjectCategory[] = [
  "apps",
  "websites",
  "automation",
  "experiments",
];

export const projects: readonly Project[] = [
  {
    slug: "anotherschedulr",
    name: "AnotherSchedulr",
    category: "apps",
    kind: "My own product",
    plain:
      "Online booking for one-person service businesses: a branded booking page, deposits, no-show protection and reminders.",
    image: {
      src: "/projects/anotherschedulr.jpg",
      alt: "AnotherSchedulr sample dashboard: the next appointment, today’s schedule, visit counts for the week and month, and shortcuts",
    },
    description:
      "Multi-tenant booking platform for service businesses: white-labeled booking pages, deposits, no-show protection and intake forms.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Square"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Prisma 7",
      "PostgreSQL / Supabase",
      "NextAuth",
      "Square SDK",
      "Stripe Connect",
      "AWS SES",
      "Upstash Redis",
      "Sentry",
      "Vitest",
      "Playwright",
      "Vercel",
    ],
    status: "beta",
    year: "2025–2026",
    links: {
      live: "https://anotherschedulr.com",
    },
    summary:
      "A full booking product for solo operators and small service businesses. Each tenant gets a branded booking page on their own subdomain, a calendar with real availability rules, deposits or saved-card no-show protection, intake forms, reminders and reports. One flat plan instead of per-seat pricing.",
    problem:
      "Lash techs, salons, coaches and consultants need a booking page, a calendar, deposits and no-show protection, and they end up paying per-seat prices for tools like Acuity to get it. Most of them are one person. They need the whole flow to work without a setup consultant.",
    solution:
      "A Next.js App Router monolith over PostgreSQL with Prisma. A middleware layer rewrites tenant subdomains to the public booking route, applies a per-request-nonce Content Security Policy and rate-limits traffic. Two surfaces share the codebase: a sessionless public booking flow (service, add-ons, availability, intake form, payment) and an authenticated dashboard for calendar, services, clients, email templates and reports. Reminders and follow-ups run on scheduled jobs.",
    highlights: [
      "Processor-agnostic payment layer with three modes: percentage or fixed deposit, full payment, or save-card, where the card is vaulted at booking and a capped no-show fee can be charged later. Connected-processor tokens are encrypted at rest, keeping PCI scope at SAQ A.",
      "Availability engine built around practitioners as calendars, with rule and override models and a strict wall-clock versus timezone separation so slots render correctly in the visitor's zone.",
      "Test pyramid: Vitest unit and integration projects (integration refuses to run without an explicit test database flag) plus 17 Playwright end-to-end specs including axe accessibility and Lighthouse checks.",
      "Defense in depth: 34 Prisma models scoped by owner on every query, row-level security enabled on every public table, nonce plus strict-dynamic CSP in production and distributed rate limiting.",
      "Scheduled reminders driven by Postgres cron posting to a secret-protected route, transactional email through AWS SES with a rich-text template editor.",
      "Private intake file uploads through signed URLs with server-side object verification and an orphan sweep.",
    ],
  },
  {
    slug: "streamline-performance-garage",
    name: "Streamline Performance Garage",
    category: "websites",
    kind: "Client website",
    plain:
      "Website for a Subaru, Nissan and Honda repair shop in Concord, NC, built to show up in local searches and turn visits into calls.",
    image: {
      src: "/projects/streamline-performance-garage.jpg",
      alt: "Streamline Performance Garage home page: a blue race car under the headline “Japanese automotive specialists”, with Book now and Call buttons",
    },
    description:
      "Static marketing and lead-gen site for a Subaru, Nissan and Honda specialist shop in Concord, NC.",
    tags: ["Next.js", "Tailwind", "JSON-LD", "Vitest"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript (strict)",
      "Tailwind CSS v4",
      "Zod",
      "schema-dts",
      "Vitest + Testing Library",
      "axe-core",
      "Instagram Graph API",
      "Vercel",
    ],
    status: "live",
    year: "2026",
    links: {
      live: "https://streamlineperformancellc.com",
      repo: "https://github.com/velas017/streamlinePerformanceGarage",
    },
    summary:
      "A fully static, fully prerendered site for an independent Japanese-import repair shop serving the Charlotte metro. Built for local search first: one physical-location page with structured data, separate service-area pages, and a clear path from search result to phone call or contact form.",
    problem:
      "The shop's old domain redirected somewhere else, so it had no web presence it owned. It needed to rank for searches like \"Subaru mechanic Concord NC\" and turn those visits into calls and leads, with a site the owner would not have to babysit.",
    solution:
      "Next.js App Router with every one of its 39 routes prerendered. All business identity (name, address, hours, socials, geo) flows from a single typed config into both the rendered markup and JSON-LD, so nothing drifts. Page content lives as typed arrays that pages map over, and leads post to a webhook through a validated server action.",
    highlights: [
      "Typed routes everywhere: every internal link is checked by the TypeScript compiler, and raw Link usage is banned in favor of a typed wrapper.",
      "Accessibility as a test gate: strict jsx-a11y linting plus five axe-core test suites covering the carousel, layout, gallery, sections and contact form. Definition of done is Lighthouse mobile Performance 95+, Accessibility 100, SEO 95+.",
      "SEO rules enforced by unit tests, including sitemap correctness, and JSON-LD produced only from typed schema builders (AutoRepair, Service, ImageGallery).",
      "Instagram feed without a third-party widget: server-side fetch, Zod validation, hourly ISR cache, and a graceful follow card when no token is configured. A script refreshes the long-lived token in place.",
      "Gallery import pipeline that optimizes and strips EXIF from source photos, appends to a typed manifest, and fails tests on missing alt text.",
      "Fail-fast environment validation at boot, so a missing lead webhook surfaces as an error instead of a silently dropped lead.",
    ],
  },
  {
    slug: "estheticly-skincare",
    name: "EstheticLY Skincare",
    category: "websites",
    kind: "Client website",
    plain:
      "Website for a Charlotte esthetician. Clients read about treatments and aftercare, then book online.",
    image: {
      src: "/projects/estheticly-skincare.jpg",
      alt: "EstheticLY Skincare home page with the headline “Start your skincare journey” beside a photo of the esthetician at work",
    },
    description:
      "Multi-page site for a Charlotte, NC esthetician with hardened Acuity booking embed and local-business structured data.",
    tags: ["Next.js", "CSS Modules", "Acuity", "WCAG 2.2"],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "CSS Modules + custom properties",
      "Acuity Scheduling embed",
      "Square gift cards",
      "Vercel",
    ],
    status: "live",
    year: "2025–2026",
    links: {
      live: "https://estheticlyskincare.com",
      repo: "https://github.com/velas017/estheticlyNextjs",
    },
    summary:
      "A seven-page marketing site for a solo licensed esthetician. It explains treatments, prep and aftercare, and funnels clients into her existing Acuity booking flow instead of DMs. Delivered, in use, and maintained through client content updates.",
    problem:
      "A one-person skincare studio needed to be found locally, answer the pre- and post-treatment questions clients ask over and over, and get bookings into one system. The existing setup was social media DMs and word of mouth.",
    solution:
      "Next.js App Router, server components by default, styled with CSS Modules over a small token system. Each route is composed from marketing sections driven by typed content modules, so the client's price and FAQ changes are data edits. Booking is an embedded Acuity scheduler gated behind policy acceptance.",
    highlights: [
      "Hand-written Content Security Policy plus HSTS, nosniff, Referrer-Policy and Permissions-Policy headers, with narrowly scoped exceptions for the Acuity embed and a documented reason for each one.",
      "Self-resizing booking iframe that listens for postMessage height events and hard-checks the message origin before touching the DOM, with a shimmer skeleton until load.",
      "Policy gate: the scheduler only renders after the client has read the cancellation and late policies.",
      "BeautySalon JSON-LD with address, phone, opening hours and social profiles, sourced from the same content module the contact page renders.",
      "WCAG 2.2 AA accessibility pass across the site, including a skip link and a contrast fix for mobile dark mode.",
      "Zero runtime dependencies beyond React and Next.",
    ],
  },
  {
    slug: "homies-coffee",
    name: "Homies",
    category: "websites",
    kind: "Concept site",
    plain:
      "A concept pitched to a Charlotte coffee and matcha cart: the menu, hours and address on one page built for a phone. Not their official site; shown with their permission.",
    image: {
      src: "/projects/homies-coffee.jpg",
      alt: "Homies concept site: their three-bear logo above a card with the hours and address, beside a menu of specialty drinks with small photos and prices",
    },
    description:
      "One-page static menu site for a coffee and matcha cart, built phone-first to WCAG 2.2 AA.",
    tags: ["Next.js", "Tailwind", "WCAG 2.2", "axe-core"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript (strict)",
      "Tailwind CSS v4",
      "Zod",
      "Vitest + Testing Library",
      "axe-core",
      "Vercel",
    ],
    status: "live",
    year: "2026",
    links: {
      live: "https://homies-coffee-tan.vercel.app",
      repo: "https://github.com/velas017/homies-coffee",
    },
    summary:
      "A concept I designed and built as a pitch to Homies, a coffee and matcha cart in Charlotte, NC. One static page answers what a visitor wants to know: what is on the menu, where the cart is, and when it is open. It was designed for the owners to run themselves: change the menu and its photos, mark a drink sold out, and update the address and hours from a phone at the cart. The demo is shown with their permission, is hidden from search engines, and says on every page that it is not their official site.",
    problem:
      "Most of the cart's visitors would arrive on a phone from Instagram, wanting the menu, the address and the hours without hunting for them. The menu changes often and the cart may move, so the owners need to change both themselves, without a developer. The business also has a look worth keeping: white pages, bears drawn in navy outline, and yellow lettering that is too pale to read as text on white.",
    solution:
      "Next.js App Router with one prerendered page and no client components. The design was agreed before any code through an interactive plan with live mockups and fourteen numbered decisions. The name, address and hours come from one typed config, and the menu is typed data validated with Zod, so components hold no business details. Colors were measured from the business's own images and stored as tokens.",
    highlights: [
      "Made for the owners to keep current. The approved plan included a working prototype of a private editor for their phone: mark a drink sold out, change a price, add a drink, post a notice for a day off, and change the address and hours, with the public page updating as they do. The page was built ready for it: it takes the menu as data, already shows “Sold out today”, and reads the address and hours from one config. The editor was the next phase and was not built.",
      "Approval before code: a published plan with clickable mockups and fourteen decisions. The answers became the build scope, and the options that were declined are recorded so they are not proposed again.",
      "Contrast measured in a unit test from the real color tokens. The brand yellow is 1.3 to 1 on white, so it only appears as a highlight behind navy words, where the pair is 7.6 to 1.",
      "A browser check with no extra dependency: a script drives Chrome over its debugging port at seven widths from 320 to 1440 px, compares every element's edges with the viewport, measures every link and button against a 44 px minimum, and runs axe with contrast on.",
      "Prices are shown short and spoken in full: the page shows “$6.50 / $7.50” and a screen reader hears “12 oz $6.50, 16 oz $7.50”.",
      "63 tests, including an axe test for every section and for the whole page, plus strict jsx-a11y linting.",
      "Nothing invented: every fact on the page comes from the business's Instagram bio or its printed menu, and a missing fact is left out.",
    ],
  },
  {
    slug: "special-delivery-presents",
    name: "Special Delivery Presents",
    category: "experiments",
    kind: "Research plan",
    plain: "Research and a build plan for a nightlife promoter’s event site.",
    description:
      "Research and architecture plan for a nightlife promoter site: event calendar, venues, ticket links and VIP capture.",
    tags: ["Research", "Next.js", "Sanity", "SEO"],
    stack: [
      "Next.js App Router (proposed)",
      "Tailwind CSS v4 (proposed)",
      "Sanity CMS (proposed)",
      "Vercel ISR (proposed)",
    ],
    status: "research",
    year: "2026",
    summary:
      "A pre-build teardown and plan for an events brand that needs a public calendar with detail pages, venue and recurring-series pages, private-event lead capture and a VIP list. No code yet by design: the open questions belong to the owner, so the work so far is research that makes the build cheap once they answer.",
    problem:
      "Event pages are the long-tail search surface for a promoter, so the site has to be discoverable per event, keep up with ticketing platforms, and still be simple enough for a promoter to run. Picking the wrong ingestion strategy up front would mean maintaining scrapers forever.",
    solution:
      "A competitive teardown of a comparable promoter site, fingerprinted from response headers and asset URLs to identify Next.js with ISR on Vercel and Sanity as the CMS. From that, a proposed architecture: CMS-managed events first, a scheduled ingestion sync only if the brand sells on more than one platform, and server routes for VIP and contact forms.",
    highlights: [
      "Identified the reference site's stack from prerender and stale-time headers, DNS, and CDN image URLs, without access to its source.",
      "Captured a concrete event data model from the reference feed that maps cleanly onto Event JSON-LD, a JSON feed and an ICS feed.",
      "Documented and then argued against the reference's hourly multi-source scraper pipeline for a brand that likely uses one ticketing platform.",
      "Planned SEO surface: JSON-LD on every page, generated Open Graph images, llms.txt, and JSON plus ICS alternate feeds.",
      "Recorded design direction: dark-only, flyer-forward card grid with brand and venue filter chips.",
    ],
  },
];
