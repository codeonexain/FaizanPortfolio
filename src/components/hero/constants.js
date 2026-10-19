import { Mail } from "lucide-react";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { GrOracle } from "react-icons/gr";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiAngular,
  SiBootstrap,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiDjango,
  SiFastapi,
  SiGo,
  SiLaravel,
  SiSpringboot,
  SiFlutter,
  SiExpo,
  SiMongodb,
  SiPostgresql,
  SiSqlite,
  SiMysql,
  SiRedis,
  SiPython,
  SiOpenjdk,
  SiCplusplus,
  SiC,
  SiDart,
  SiPhp,
  SiRust,
  SiDocker,
  SiLinux,
  SiGit,
  SiGithub,
  SiPostman,
  SiNginx,
  SiJenkins,
  SiShopify,
  SiFirebase,
} from "react-icons/si";

function skill(icon, label, color, description, highlights) {
  return { icon, label, color, description, highlights };
}

export const stats = [
  { number: "20+", label: "Projects shipped" },
  { number: "04", label: "Roles held" },
  { number: "05", label: "Mobile apps" },
  { number: "03", label: "Shopify stores" },
];

export const socials = [
  { icon: Mail, href: "mailto:faizanbasheer38@gmail.com", label: "Email" },
  { icon: FaWhatsapp, href: "https://wa.me/+923329874805", label: "WhatsApp" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/faizan-basheer", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/fayzan101", label: "GitHub" },
];

export const hollowText =
  "text-transparent [-webkit-text-stroke:1px_theme(colors.foreground)] [paint-order:stroke_fill]";

/** Skills from old portfolio — same DeviceMockup styling, real brand icons */
export const stacks = {
  Frontend: [
    skill(SiReact, "React", "#61DAFB", "Component-driven UIs for dashboards, portals, and product frontends.", ["Production React UIs", "Reusable components", "Interactive interfaces"]),
    skill(SiNextdotjs, "Next.js", "#000000", "Full-stack web apps with App Router, SSR/SEO, and API routes.", ["Management portals", "App Router", "Production deploys"]),
    skill(SiAngular, "Angular", "#DD0031", "Structured SPA work including control-plane UIs for security tooling.", ["Component architecture", "TypeScript apps", "Enterprise-style UIs"]),
    skill(SiTypescript, "TypeScript", "#3178C6", "Type-safe frontends and shared contracts across the stack.", ["Reusable components", "Next.js apps", "Safer refactors"]),
    skill(SiJavascript, "JavaScript", "#F7DF1E", "Core language for interactive UI and Shopify customization.", ["ES6+", "Browser APIs", "Storefront scripts"]),
    skill(SiTailwindcss, "Tailwind", "#06B6D4", "Utility-first styling for fast, consistent responsive layouts.", ["Design systems", "Responsive UI", "Rapid iteration"]),
    skill(SiBootstrap, "Bootstrap", "#7952B3", "Component toolkit for solid layouts when a classic grid helps ship faster.", ["Responsive grids", "UI scaffolding", "Cross-browser basics"]),
    skill(SiHtml5, "HTML", "#E34F26", "Semantic structure for accessible, crawlable pages.", ["Semantic markup", "Accessibility", "SEO-friendly structure"]),
    skill(SiCss, "CSS", "#1572B6", "Layout, motion, and visual polish across web and storefronts.", ["Responsive CSS", "Custom themes", "Modern layouts"]),
  ],

  Backend: [
    skill(SiNodedotjs, "Node.js", "#339933", "Server-side JavaScript for APIs and full-stack services.", ["REST APIs", "SaaS backends", "Realtime services"]),
    skill(SiNestjs, "NestJS", "#E0234E", "Modular Node frameworks for structured production APIs.", ["Auth & roles", "Scalable modules", "Enterprise patterns"]),
    skill(SiExpress, "Express", "#000000", "Lightweight routing and middleware for REST services.", ["API routing", "Middleware", "Client product backends"]),
    skill(SiDjango, "Django", "#092E20", "Python web framework for structured server applications.", ["Batteries-included", "ORM workflows", "Admin tooling"]),
    skill(SiFastapi, "FastAPI", "#009688", "High-performance Python APIs for analytics and services.", ["WorkPulse AI APIs", "Typed endpoints", "Async-friendly"]),
    skill(SiGo, "Go", "#00ADD8", "Efficient backend services when performance and simplicity matter.", ["APIs & tooling", "Concurrency", "Cloud-friendly services"]),
    skill(SiLaravel, "Laravel", "#FF2D20", "PHP SaaS backends including multi-tenant deployments.", ["Multi-tenant SaaS", "Eloquent & queues", "Dockerized APIs"]),
    skill(SiSpringboot, "Spring Boot", "#6DB33F", "Java backends for policy-heavy systems like zero-trust simulators.", ["Security services", "PostgreSQL apps", "Docker compose"]),
  ],

  Mobile: [
    skill(SiFlutter, "Flutter", "#02569B", "Cross-platform mobile apps shipped to Google Play.", ["Orio OMS", "Realtime tracking", "Firebase integration"]),
    skill(SiExpo, "Expo", "#000020", "React Native tooling for faster mobile iteration when the stack fits.", ["Mobile workflows", "Rapid prototyping", "Shared JS skills"]),
  ],

  Databases: [
    skill(SiPostgresql, "PostgreSQL", "#4169E1", "Primary relational database for production backends.", ["Relational modeling", "SaaS data", "Transactional workloads"]),
    skill(SiMongodb, "MongoDB", "#47A248", "Document store for flexible product and user data.", ["Flexible schemas", "App data", "JSON-friendly docs"]),
    skill(SiSqlite, "SQLite", "#003B57", "Embedded SQL for local tools, prototypes, and lightweight apps.", ["Local persistence", "Lightweight apps", "Dev tooling"]),
    skill(SiMysql, "MySQL", "#4479A1", "Classic relational SQL for backends and CMS-style data.", ["SQL queries", "Relational data", "Legacy + modern apps"]),
    skill(SiRedis, "Redis", "#DC382D", "In-memory cache and fast ephemeral state.", ["Caching", "Sessions", "Queues & rate limits"]),
    skill(GrOracle, "Oracle", "#F80000", "Enterprise relational database experience from coursework and projects.", ["SQL", "Enterprise DBs", "Schema design"]),
  ],

  Languages: [
    skill(SiPython, "Python", "#3776AB", "Scripting, APIs, and AI-adjacent services with FastAPI.", ["FastAPI services", "Automation", "Data tooling"]),
    skill(SiOpenjdk, "Java", "#007396", "JVM language for Spring Boot and systems coursework.", ["Spring Boot", "OOP", "Backend services"]),
    skill(SiCplusplus, "C++", "#00599C", "Systems and DSA work where performance matters.", ["DSA", "Native tooling", "Performance code"]),
    skill(SiC, "C", "#A8B9CC", "Low-level fundamentals from Computer Science studies.", ["Memory basics", "Algorithms", "Systems intro"]),
    skill(SiDart, "Dart", "#0175C2", "Language behind Flutter apps shipped to production.", ["Flutter apps", "Null safety", "Mobile UI logic"]),
    skill(SiPhp, "PHP", "#777BB4", "Server language for Laravel multi-tenant SaaS work.", ["Laravel", "SaaS APIs", "Server rendering"]),
    skill(SiRust, "Rust", "#000000", "Systems language explored for safe, fast tooling.", ["Systems interest", "Safety-focused code", "Learning projects"]),
  ],

  Tools: [
    skill(SiDocker, "Docker", "#2496ED", "Containers for consistent local and production environments.", ["Compose stacks", "Deploy consistency", "Service isolation"]),
    skill(SiLinux, "Linux", "#FCC624", "Day-to-day server and development environment.", ["Servers", "CLI workflows", "Deploy targets"]),
    skill(SiGit, "Git", "#F05032", "Source control across every project and team workflow.", ["Branching", "Reviews", "History"]),
    skill(SiGithub, "GitHub", "#181717", "Host repositories, pull requests, and collaborate on shipped work.", ["Open source", "CI hooks", "Team collab"]),
    skill(SiPostman, "Postman", "#FF6C37", "API exploration and debugging while building backends.", ["Endpoint testing", "Collections", "Auth flows"]),
    skill(SiNginx, "Nginx", "#009639", "Reverse proxy and static hosting in production setups.", ["Reverse proxy", "TLS termination", "Static assets"]),
    skill(SiJenkins, "Jenkins", "#D24939", "CI automation for build and deploy pipelines.", ["Pipelines", "Automation", "Build agents"]),
    skill(SiShopify, "Shopify", "#7AB55C", "Custom storefronts and Liquid themes for live brands.", ["Clean Fuel Crew", "Theme work", "Commerce UX"]),
    skill(SiFirebase, "Firebase", "#FFCA28", "Auth, realtime data, and mobile backend services.", ["Auth", "Firestore", "Mobile backends"]),
  ],
};