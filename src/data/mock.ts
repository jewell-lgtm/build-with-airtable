import type { Course, Module, Lesson } from "./types";

export const course: Course = {
  id: "course-1",
  title: "Build a Conference App with Airtable",
  slug: "conference-app",
  description:
    "Learn to build a full conference app — schedule, speakers, ticketing — using Airtable as your admin interface and Astro for the frontend.",
  status: "published",
};

export const modules: Module[] = [
  {
    id: "mod-1",
    title: "The Pattern",
    order: 1,
    courseId: "course-1",
  },
  {
    id: "mod-2",
    title: "Setup",
    order: 2,
    courseId: "course-1",
  },
  {
    id: "mod-3",
    title: "API Layer",
    order: 3,
    courseId: "course-1",
  },
  {
    id: "mod-4",
    title: "Conference Site",
    order: 4,
    courseId: "course-1",
  },
  {
    id: "mod-5",
    title: "Ticketing",
    order: 5,
    courseId: "course-1",
  },
  {
    id: "mod-6",
    title: "Deploy",
    order: 6,
    courseId: "course-1",
  },
];

export const lessons: Lesson[] = [
  {
    id: "les-1",
    title: "Why Airtable as Your Admin Interface",
    slug: "why-airtable",
    order: 1,
    moduleId: "mod-1",
    status: "published",
    content: `Every app needs an admin interface. Most developers build one from scratch — login screens, CRUD forms, validation, role-based access. It takes weeks and nobody enjoys it.

What if you skipped all that?

**Airtable gives you a production-ready admin interface for free.** Your non-technical team members already know how to use it. It has views, filters, forms, automations, and a solid API.

## The Pattern

The idea is simple:

1. **Airtable** = your back-office / admin panel
2. **Your code** = the public-facing frontend
3. **Airtable API** = the bridge between them

Your content team edits data in Airtable. Your site reads from the API and renders it. No CMS to build, no admin panel to maintain.

## When This Works Well

- **Content-driven apps** — conferences, directories, job boards, course platforms
- **Internal tools** — dashboards, approval workflows, inventory
- **MVPs** — ship fast, validate, then build custom if needed
- **Small teams** — where the "admin" is 1-3 people

## When It Doesn't

- **High-traffic writes** — Airtable API has rate limits (5 req/sec)
- **Complex relational data** — Airtable isn't Postgres
- **User-generated content at scale** — you'll outgrow it
- **Apps needing real-time updates** — no websockets

## What We're Building

In this course, you'll build a **conference app** with:
- A schedule page showing talks by day/track
- Speaker profile pages
- A ticketing system with Stripe
- All managed through Airtable

The person running the conference edits speakers, schedule, and tracks in Airtable. The public site updates automatically.

Let's get started.`,
  },
  {
    id: "les-2",
    title: "When to Use This (and When Not To)",
    slug: "when-to-use",
    order: 2,
    moduleId: "mod-1",
    status: "published",
    content: `Before we start building, let's get specific about when the Airtable-as-admin pattern is the right call.

## The Decision Framework

Ask yourself three questions:

### 1. Who's managing the data?

If it's a **small team** (1-10 people) who need to add, edit, and organize records — Airtable is perfect. They get a spreadsheet-like interface they already understand, with views, filters, and forms built in.

If it's **end users at scale** creating their own content — Airtable isn't the right backend. You'd need user auth, permissions, and write throughput that Airtable can't handle.

### 2. How complex is the data model?

Airtable handles **flat-ish data** well. A few linked tables, some lookups, rollups — no problem. Think:
- Speakers → linked to Talks
- Talks → linked to Tracks and Rooms
- Sponsors → linked to Tiers

Once you need deeply nested relationships, complex joins, or transactions — reach for a real database.

### 3. How often does the data change?

**Hourly or daily updates?** Perfect for Airtable + SSG (static site generation). Rebuild the site on each change.

**Real-time updates every second?** Not a fit. Airtable's API isn't designed for polling or streaming.

## Real Examples

| Use Case | Airtable Fit? | Why |
|----------|:---:|-----|
| Conference schedule | ✅ | Small team edits, infrequent updates |
| Restaurant menu | ✅ | Owner updates weekly |
| Job board | ✅ | HR posts jobs, candidates view |
| Social media feed | ❌ | User-generated, real-time, high volume |
| E-commerce catalog (small) | ✅ | <1000 products, team-managed |
| E-commerce catalog (large) | ❌ | Need search, facets, inventory sync |

## The Escape Hatch

One of the best things about this pattern: **it's easy to migrate away from**. Your frontend code doesn't care where the data comes from. When you outgrow Airtable, swap the data layer for a real database. The rest stays the same.

We'll design our code with this in mind — a clean data layer that could point to Airtable today and Postgres tomorrow.

Next up: designing the Airtable base for our conference app.`,
  },
  {
    id: "les-3",
    title: "Designing Your Airtable Base",
    slug: "designing-base",
    order: 1,
    moduleId: "mod-2",
    status: "draft",
    content: `Coming soon — we'll design the tables, fields, and relationships for our conference app.`,
  },
  {
    id: "les-4",
    title: "Connecting Astro to Airtable",
    slug: "connecting-astro",
    order: 1,
    moduleId: "mod-3",
    status: "draft",
    content: `Coming soon — we'll build a typed data fetching layer.`,
  },
  {
    id: "les-5",
    title: "Building the Schedule Page",
    slug: "schedule-page",
    order: 1,
    moduleId: "mod-4",
    status: "draft",
    content: `Coming soon — building the conference schedule.`,
  },
  {
    id: "les-6",
    title: "Adding Stripe Ticketing",
    slug: "stripe-ticketing",
    order: 1,
    moduleId: "mod-5",
    status: "draft",
    content: `Coming soon — integrating Stripe for ticket purchases.`,
  },
  {
    id: "les-7",
    title: "Ship It on Vercel",
    slug: "ship-it",
    order: 1,
    moduleId: "mod-6",
    status: "draft",
    content: `Coming soon — deploying to Vercel with rebuild triggers.`,
  },
];
