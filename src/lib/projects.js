export const PROJECTS = [
  {
    slug: "orio-oms",
    title: "Orio",
    stack: "Flutter, Firebase, Mobile",
    tag: "mobile",
    image: "/projects/orio.png",
    gallery: ["/projects/orio.png"],
    description:
      "Order management app for field teams — orders, dashboards, create-order flows, reports, and aging balances. Live on Google Play (4.6★, 100+ downloads).",
    overview:
      "Built at Orio Technologies as a Flutter Order Management System. The app covers order lists with status tracking, sales and recovery dashboards, customer/item/warehouse order creation, reporting grids, and customer aging balances — shipped to the Google Play Store for ORIO TECHNOLOGIES (PRIVATE) LIMITED.",
    role: "Flutter developer responsible for app features, Firebase-backed workflows, stability work, and Play Store launch.",
    features: [
      {
        title: "Orders & status tracking",
        description:
          "Order IDs, values in PKR, and statuses such as Open and Delivered for field operations.",
      },
      {
        title: "Sales dashboard",
        description:
          "Total sale, recovery, order, delivery, and visit metrics with trend charts.",
      },
      {
        title: "Create order flow",
        description:
          "Forms for customer, item, quantity, and warehouse selection.",
      },
      {
        title: "Reports & aging",
        description:
          "Day summary, sale report, customer ledger, salesperson performance, and outstanding balances.",
      },
    ],
    technicalHighlights: [
      "Flutter cross-platform UI",
      "Firebase auth and realtime data",
      "Google Play Store release",
      "Production field-ops workflows",
    ],
    architecture: {
      mobile: "Flutter client for order, inventory, and reporting workflows.",
      backend: "Firebase services for auth, data, and realtime updates.",
    },
    learning:
      "Shipped a real client Flutter product from development through Play Store release for field teams.",
    liveUrl: "https://play.google.com/store/apps/details?id=com.orio.oms",
  },
  {
    slug: "anchor-world",
    title: "Anchor World",
    stack: "Mobile, Community, Product",
    tag: "mobile",
    image: "/projects/anchor-world.png",
    gallery: ["/projects/anchor-world.png"],
    description:
      "Community product with circles, social login, feeds, and plans & points — live on Google Play for topic-based communities.",
    overview:
      "Anchor World is a community app where people join interest-based circles. It includes welcome and auth flows (Apple, Facebook, Google), registration, a featured circles feed, and a plans & points system with premium subscriptions. Live on Google Play.",
    role: "Contributor on the community product experience spanning mobile storefront presence and community features.",
    features: [
      {
        title: "Social auth",
        description:
          "Sign-in with Apple, Facebook, and Google plus email/password flows.",
      },
      {
        title: "Circles & feed",
        description:
          "Featured categories and joinable circles for Fitness, Food, and more.",
      },
      {
        title: "Plans & points",
        description:
          "Points balance and premium subscription plans with in-app purchases.",
      },
      {
        title: "Google Play",
        description:
          "Published on Google Play for Android — interest circles, posts, chat, and voice/video intros.",
      },
    ],
    technicalHighlights: [
      "Google Play listing (Mature 17+)",
      "Social login integrations",
      "Subscription / IAP plans",
      "Community circles UX",
    ],
    architecture: {
      mobile: "Native community app experience with auth, circles, and plans.",
      distribution: "Google Play Store (com.anchor.heart1).",
    },
    learning:
      "Worked on a community product spanning onboarding, social graph UX, and monetization via plans and points.",
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.anchor.heart1&hl=en",
  },
  {
    slug: "veriton-tech",
    title: "Veriton Tech Website",
    stack: "Next.js, Docker, Web",
    tag: "web",
    image: "/projects/veriton.jpg",
    gallery: ["/projects/veriton.jpg"],
    description:
      "Corporate site for Veriton — product & engineering studio positioning Android, web, Shopify, and AI with a dark, minimal brand presence.",
    overview:
      "Marketing site for Veriton Tech built with Next.js for a fast, modern experience and deployed with Docker. The hero leads with “Software with clarity and care” and clear paths into services, about, careers, FAQ, and contact.",
    role: "Full-stack / frontend developer responsible for the Next.js site experience and production deployment.",
    features: [
      {
        title: "Brand hero",
        description:
          "Studio positioning with serif display type and a dark navy gradient aesthetic.",
      },
      {
        title: "Service messaging",
        description:
          "Android, web, Shopify, and AI — built with clarity and post-launch care.",
      },
      {
        title: "Site sections",
        description:
          "Home, Services, About, Careers, FAQ, and Contact navigation.",
      },
      {
        title: "Production hosting",
        description: "Dockerized deployment for scalable production hosting.",
      },
    ],
    technicalHighlights: [
      "Next.js application",
      "Responsive marketing UI",
      "Docker production deploy",
      "Studio brand system",
    ],
    architecture: {
      frontend: "Next.js for SSR/static marketing pages and performance.",
      infrastructure: "Docker for consistent production hosting.",
    },
    learning:
      "Delivered a polished corporate marketing site that matches Veriton’s product and engineering positioning.",
    liveUrl: "https://veriton.si/",
  },
  {
    slug: "clean-fuel-crew",
    title: "The Clean Fuel Crew",
    stack: "Shopify, Liquid, JavaScript, HTML, CSS",
    tag: "shopify",
    image: "/projects/clean-fuel-crew.png",
    gallery: [
      "/projects/clean-fuel-crew.png",
      "/projects/clean-fuel-crew-2.png",
      "/projects/clean-fuel-crew-3.png",
      "/projects/clean-fuel-crew-4.png",
    ],
    description:
      "Freelance Shopify storefront for a Dubai clean-snacks brand — custom Liquid theme, product merchandising, and a live conversion-focused shop.",
    overview:
      "Customized a Shopify storefront beyond default theme behavior for The Clean Fuel Crew. Focused on Liquid templating, responsive design, and shopping flows that support a live brand.",
    role: "Shopify / frontend developer responsible for theme customization, Liquid sections, styling, and responsive storefront UX.",
    features: [
      {
        title: "Custom Shopify theme",
        description:
          "Branded storefront experience tailored to the product and market.",
      },
      {
        title: "Liquid templates",
        description:
          "Dynamic sections and templates for merchandising and content.",
      },
      {
        title: "Responsive commerce UX",
        description:
          "Consistent shopping experience across desktop and mobile.",
      },
    ],
    technicalHighlights: [
      "Shopify theme development",
      "Liquid templating",
      "Vanilla JavaScript interactions",
      "Responsive CSS",
    ],
    architecture: {
      platform: "Shopify commerce infrastructure and checkout.",
      templating: "Liquid for dynamic storefront rendering.",
      frontend: "HTML, CSS, and JavaScript for custom presentation.",
    },
    learning:
      "Practical Shopify theme work for a live brand, from Liquid structure to conversion-focused responsive UX.",
    liveUrl: "https://thecleanfuelcrew.ae/",
  },
  {
    slug: "workpulse-ai",
    title: "WorkPulse AI",
    stack: "TypeScript, FastAPI, SaaS, PostgreSQL",
    tag: "saas",
    image: "/projects/workpulse-ai.png",
    gallery: ["/projects/workpulse-ai.png"],
    description:
      "Remote Work Tracker portal — live ops metrics for employees, tasks, goals, payroll, wellness, and analytics with an AI-backed insights layer.",
    overview:
      "WorkPulse AI is an org admin portal for remote teams. The dashboard surfaces total employees, active members, task completion, projects, payroll, and wellness index, with modules for roles, users, departments, projects, tasks, goals, analytics, attendance, and wellness — backed by a FastAPI analytics service.",
    role: "Full-stack engineer responsible for portal features, API design, analytics integration, and production SaaS workflows.",
    features: [
      {
        title: "Live ops dashboard",
        description:
          "Telemetry cards for employees, task completion, projects, payroll, and wellness.",
      },
      {
        title: "Organization & work modules",
        description:
          "Roles, users, departments, projects, tasks, goals, and progress tracking.",
      },
      {
        title: "Insights",
        description:
          "Analytics, performance, attendance, and wellness views powered by portal APIs.",
      },
      {
        title: "AI productivity layer",
        description:
          "FastAPI analytics for scoring, rankings, and burnout-style signals.",
      },
    ],
    technicalHighlights: [
      "TypeScript portal application",
      "FastAPI analytics backend",
      "SaaS module architecture",
      "REST API integration",
    ],
    architecture: {
      frontend: "TypeScript portal for org administration and dashboards.",
      backend: "FastAPI service for scoring, rankings, and insights.",
      data: "Operational and analytics data for remote-team workflows.",
    },
    learning:
      "Shipped a production-oriented remote-work SaaS that connects operational UI with a dedicated analytics backend.",
    liveUrl: "https://worktracker-ai.vercel.app",
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}
