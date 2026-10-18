export const SITE_NAME = "Faizan Basheer";

export const SITE_TITLE =
  "Faizan Basheer | Full Stack Engineer in Karachi — React, Next.js, Flutter";

export const SITE_DESCRIPTION =
  "Faizan Basheer is a full stack engineer in Karachi, Pakistan, building production web and mobile products with React, Next.js, Node.js, and Flutter. Open to freelance and full-time work — 20+ shipped projects.";

export const PERSON_NAME = "Faizan Basheer";

export const PERSON_JOB_TITLE = "Full Stack Engineer";

export const PERSON_EMAIL = "faizanbasheer38@gmail.com";

export const PERSON_PHONE = "+923329874805";

export const PERSON_PHONE_DISPLAY = "+92 332 9874805";

export const PERSON_WHATSAPP_URL = "https://wa.me/+923329874805";

export const PERSON_LOCATION = "Karachi, Pakistan";

export const PERSON_SAME_AS = [
  "https://github.com/fayzan101",
  "https://www.linkedin.com/in/faizan-basheer",
];

export const PERSON_KNOWS_ABOUT = [
  "Next.js",
  "React",
  "Node.js",
  "TypeScript",
  "Flutter",
  "FastAPI",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Shopify",
  "Laravel",
];

/** Canonical production host — override with NEXT_PUBLIC_SITE_URL when the custom domain is live. */
export const DEFAULT_SITE_URL = "https://faizanbasheer.vercel.app";

function normalizeSiteUrl(value) {
  return value?.replace(/\/+$/, "");
}

export function getSiteUrl() {
  const configuredUrl = normalizeSiteUrl(
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL
  );

  if (configuredUrl) {
    return configuredUrl;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/+$/, "")}`;
  }

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return DEFAULT_SITE_URL;
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}
