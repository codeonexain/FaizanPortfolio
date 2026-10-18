export const POSTS = [
  {
    slug: "zero-trust-network-simulator",
    title: "Never Trust, Always Verify: Building a Zero-Trust Network Simulator",
    summary:
      "Continuous verification, dynamic risk scoring, and policy-based access with Spring Boot, PostgreSQL, and Angular.",
    date: "2026-04-02",
    dateLabel: "April 2, 2026",
    readTime: "7 min read",
    category: "Security",
    tags: ["Spring Boot", "Angular", "PostgreSQL", "Security"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/fayzan101/ZeroTrustNetworkArchitecture",
      },
    ],
    body: [
      {
        type: "p",
        text: "Perimeter firewalls assume the inside of the network is safe. Zero trust assumes the opposite: every user and device is untrusted until proven otherwise — and then proven again on the next request.",
      },
      {
        type: "p",
        text: "I built a Zero-Trust Network Simulator to make that model concrete: a web app where access is earned through continuous verification, not a one-time login.",
      },
      {
        type: "h2",
        text: "What the simulator does",
      },
      {
        type: "ul",
        items: [
          "Continuous verification — sessions are re-checked against policy, not only at sign-in",
          "Dynamic risk scoring — device, location, and behaviour feed a score that can tighten or relax access",
          "Policy-based access control — resources declare who may touch them and under which conditions",
          "Attack simulation — push the system with suspicious flows and watch policies respond",
        ],
      },
      {
        type: "h2",
        text: "Stack",
      },
      {
        type: "p",
        text: "Spring Boot on the backend for identity, scoring, and policy evaluation. PostgreSQL for users, devices, audit events, and policy documents. Angular for the control-plane UI. Docker so the whole estate — API, database, frontend — stands up with one compose file.",
      },
      {
        type: "h2",
        text: "The design that mattered",
      },
      {
        type: "p",
        text: "The interesting part was not the login form. It was treating every resource request as a decision:",
      },
      {
        type: "ol",
        items: [
          "Who is asking, and from which device?",
          "What is their current risk score?",
          "Does the policy for this resource allow this combination right now?",
          "Log the decision so an attack simulation can be replayed.",
        ],
      },
      {
        type: "p",
        text: "That kept the Angular UI honest: it never assumed a token meant “open everything.” The backend remained the source of truth.",
      },
      {
        type: "h2",
        text: "What I’d tighten next",
      },
      {
        type: "p",
        text: "I’d add more realistic device posture signals and make attack scenarios scriptable. The core idea already holds: never trust, always verify is easier to teach when you can watch it fail closed.",
      },
    ],
  },
  {
    slug: "orio-oms-play-store",
    title: "How I Shipped the Orio OMS Flutter App to the Play Store",
    summary:
      "Production order management with realtime tracking, Firebase, and a clean path from development to Google Play.",
    date: "2026-02-15",
    dateLabel: "February 15, 2026",
    readTime: "8 min read",
    category: "Mobile",
    tags: ["Flutter", "Firebase", "Play Store"],
    links: [
      {
        label: "OMS on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.orio.oms",
      },
    ],
    body: [
      {
        type: "p",
        text: "While working as a Flutter developer at Orio Technologies, I helped build and ship the Order Management System (OMS) — a mobile app for tracking orders, managing inventory, and keeping field teams in sync. It’s live on Google Play today.",
      },
      {
        type: "p",
        text: "This post covers what we built, the technical decisions that mattered, and what I learned taking a business app from development to production release.",
      },
      {
        type: "h2",
        text: "The problem we were solving",
      },
      {
        type: "p",
        text: "Retail and distribution teams needed a single place to create orders, check stock levels, and follow delivery status — without calling the warehouse or digging through spreadsheets. The app had to work on mid-range Android devices, handle spotty connectivity, and stay fast when order lists grew.",
      },
      {
        type: "h2",
        text: "Stack and architecture",
      },
      {
        type: "ul",
        items: [
          "Flutter for a single codebase across Android devices",
          "Firebase Authentication for secure sign-in",
          "Cloud Firestore for real-time order and inventory sync",
          "REST APIs for operations that needed server-side validation",
          "Firebase Cloud Messaging for order status push notifications",
        ],
      },
      {
        type: "p",
        text: "We kept the UI layer thin: screens consumed repository classes that abstracted whether data came from Firestore or the REST API. That made offline-friendly caching and later backend changes much easier.",
      },
      {
        type: "h2",
        text: "Features that shaped the build",
      },
      {
        type: "h3",
        text: "Real-time order tracking",
      },
      {
        type: "p",
        text: "Firestore listeners updated order status across devices within seconds. We mapped statuses (pending → confirmed → dispatched → delivered) to a clear timeline UI so non-technical users could scan progress at a glance.",
      },
      {
        type: "h3",
        text: "Inventory handling",
      },
      {
        type: "p",
        text: "Stock levels were validated on the server before an order was confirmed. The app showed optimistic UI updates but rolled back gracefully when the API rejected an out-of-stock line item.",
      },
      {
        type: "h3",
        text: "Role-based flows",
      },
      {
        type: "p",
        text: "Sales reps, supervisors, and admins saw different navigation stacks. We used route guards and feature flags stored per user document in Firestore.",
      },
      {
        type: "h2",
        text: "Shipping to the Play Store",
      },
      {
        type: "ol",
        items: [
          "App signing — Play App Signing with an upload key stored securely",
          "Privacy policy & data safety — documented Firebase data collection for the Play Console form",
          "Screenshots & listing — real device frames with short feature bullets",
          "Internal → closed → production — staged rollout with Orio’s ops team first",
          "ProGuard / R8 — release builds tested early; Firebase rules verified",
        ],
      },
      {
        type: "h2",
        text: "What I’d do again (and what I’d change)",
      },
      {
        type: "p",
        text: "Do again: invest in repository pattern and typed models from day one. Define order state machines explicitly before building screens.",
      },
      {
        type: "p",
        text: "Change: add integration tests for the checkout flow earlier. We caught edge cases late that automation would have found sooner.",
      },
    ],
  },
  {
    slug: "multi-tenant-saas-laravel-docker",
    title: "Building a Multi-Tenant SaaS Backend with Laravel & Docker",
    summary:
      "Tenant isolation, shared infrastructure, and containerized deployment for a scalable PHP SaaS API.",
    date: "2025-11-08",
    dateLabel: "November 8, 2025",
    readTime: "10 min read",
    category: "Backend",
    tags: ["Laravel", "Docker", "SaaS"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/fayzan101/Laravel-Dockerized-Server",
      },
    ],
    body: [
      {
        type: "p",
        text: "One of my backend projects is a multi-tenant SaaS API built with Laravel and deployed with Docker. The goal: multiple clients on one deployment, each with isolated data, without running a separate server per customer.",
      },
      {
        type: "p",
        text: "This post explains the architecture choices — not Laravel basics, but the decisions that make multi-tenancy work in production.",
      },
      {
        type: "h2",
        text: "Why multi-tenant?",
      },
      {
        type: "p",
        text: "Separate deployments per client don’t scale operationally. You want one codebase, one pipeline, shared monitoring — but hard boundaries so Client A never sees Client B’s data. For a B2B SaaS dashboard and API, that boundary is non-negotiable.",
      },
      {
        type: "h2",
        text: "Tenant isolation strategy",
      },
      {
        type: "p",
        text: "I used a shared database, shared schema model with a tenant_id column on tenant-scoped tables. It’s the right trade-off for this project’s scale:",
      },
      {
        type: "ul",
        items: [
          "Cheaper and simpler to operate than database-per-tenant",
          "Easier migrations across all tenants at once",
          "Still secure when every query is scoped through middleware",
        ],
      },
      {
        type: "h3",
        text: "How tenancy is resolved",
      },
      {
        type: "ol",
        items: [
          "Request arrives with subdomain, header (X-Tenant-ID), or JWT claim",
          "Tenant middleware resolves the tenant record and binds it to the request context",
          "Global Eloquent scope automatically applies where tenant_id = ? on scoped models",
          "Jobs and queued workers re-hydrate tenant context before handling tasks",
        ],
      },
      {
        type: "h2",
        text: "Docker setup",
      },
      {
        type: "ul",
        items: [
          "PHP-FPM — Laravel application container",
          "Nginx — reverse proxy, static assets, rate limiting",
          "MySQL — primary datastore",
          "Redis — cache, sessions, queue backend",
        ],
      },
      {
        type: "p",
        text: "docker-compose wires services for local dev. Production uses the same images with environment-specific .env files — no “works on my machine” surprises.",
      },
      {
        type: "h2",
        text: "Security checklist",
      },
      {
        type: "ul",
        items: [
          "Never trust client-supplied tenant_id in the request body — derive from auth token only",
          "Encrypt sensitive tenant config at rest",
          "Per-tenant rate limits to prevent noisy-neighbor abuse",
          "Audit log table for admin actions",
        ],
      },
      {
        type: "h2",
        text: "When to choose a different model",
      },
      {
        type: "p",
        text: "If you have enterprise clients demanding physical isolation, or strict compliance requiring separate databases, move to database-per-tenant or schema-per-tenant. Start simple unless regulation forces complexity.",
      },
    ],
  },
  {
    slug: "blockchain-order-management",
    title: "Blockchain Order Management: PostgreSQL Meets Hyperledger Fabric",
    summary:
      "Hybrid architecture for fast day-to-day queries and immutable order history on the ledger.",
    date: "2025-09-22",
    dateLabel: "September 22, 2025",
    readTime: "9 min read",
    category: "Systems",
    tags: ["Hyperledger", "PostgreSQL", "Node.js"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/fayzan101/BlockChainOms",
      },
    ],
    body: [
      {
        type: "p",
        text: "Not every order needs to live on a blockchain — but audit trails that no single party can tamper with? That’s a different story. I built a Blockchain Order Management System that combines the speed of PostgreSQL with the immutability of Hyperledger Fabric.",
      },
      {
        type: "h2",
        text: "The requirement",
      },
      {
        type: "ul",
        items: [
          "Fast dashboards — filter thousands of orders by date, status, customer",
          "Tamper-evident history — proof that order records weren’t altered after settlement",
          "Multi-party trust — supplier, distributor, and auditor reading the same truth",
        ],
      },
      {
        type: "p",
        text: "Pure on-chain storage fails the first requirement. Pure PostgreSQL fails the second. The answer is a hybrid ledger.",
      },
      {
        type: "h2",
        text: "Architecture overview",
      },
      {
        type: "pre",
        code: "Client (JS) → REST API (Node.js)\n              ├── PostgreSQL  (operational data, queries)\n              └── Fabric SDK  (hash + anchor to ledger)",
      },
      {
        type: "h3",
        text: "PostgreSQL layer",
      },
      {
        type: "p",
        text: "Stores everything the UI needs day-to-day: orders, line items, customers, statuses, timestamps. Normal indexes, JOINs, reporting — all the stuff blockchains are bad at.",
      },
      {
        type: "h3",
        text: "Hyperledger Fabric layer",
      },
      {
        type: "p",
        text: "When an order reaches a milestone, the API writes a compact event record to the chain: order ID, status transition, hash of the canonical snapshot, timestamp, and actor identity. We don’t store full payloads on-chain — only fingerprints.",
      },
      {
        type: "h2",
        text: "Write path",
      },
      {
        type: "ol",
        items: [
          "API validates and persists order to PostgreSQL inside a transaction",
          "On success, enqueue a Fabric transaction (async to avoid blocking the user)",
          "Chaincode appends immutable record; callback updates ledger_tx_id on the order row",
          "If Fabric is temporarily down, retry queue holds events — operational DB stays available",
        ],
      },
      {
        type: "p",
        text: "This was key: the app stays usable even when the ledger is slow or unavailable. Blockchain augments trust; it doesn’t block business.",
      },
      {
        type: "h2",
        text: "What I learned",
      },
      {
        type: "ul",
        items: [
          "Put blockchain at the edge of your domain — anchoring and verification — not at the center",
          "Design for ledger downtime from day one",
          "Hash snapshots, don’t dump JSON on-chain",
          "Document the verification story for non-blockchain stakeholders",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return POSTS.find((post) => post.slug === slug);
}

export function getAllPosts() {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}
