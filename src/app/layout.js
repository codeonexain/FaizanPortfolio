import "./globals.css";
import ClickBurst from "@/components/ClickBurst";
import StartupGate from "@/components/StartupGate";
import {
  absoluteUrl,
  PERSON_SAME_AS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from "@/lib/site";

export const metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: absoluteUrl("/") }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Faizan Basheer",
    "Faizan",
    "fayzan101",
    "full stack engineer Karachi",
    "React developer Pakistan",
    "Next.js developer",
    "Flutter developer",
    "Node.js",
    "Shopify developer",
    "freelance software engineer",
    "Strug Inc",
    "FAST NUCES",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "profile",
    locale: "en_US",
    siteName: SITE_NAME,
    url: absoluteUrl("/"),
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: absoluteUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Faizan Basheer — Full Stack Engineer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Full stack engineer — React, Next.js, Node.js, Flutter. 20+ shipped projects. Based in Karachi, Pakistan.",
    images: [absoluteUrl("/og-image.png")],
  },
  alternates: {
    canonical: "/",
    types: {
      "text/plain": absoluteUrl("/llms.txt"),
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "profile:first_name": "Faizan",
    "profile:last_name": "Basheer",
    "profile:username": "faizanbasheer",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <link
          rel="preload"
          href="/fonts/Wedges.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/BricolageGrotesque.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Raleway.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link rel="me" href={PERSON_SAME_AS[0]} />
        <link rel="me" href={PERSON_SAME_AS[1]} />
        <link
          rel="alternate"
          type="text/plain"
          href={absoluteUrl("/llms.txt")}
          title="LLM / AI summary"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ClickBurst />
        <StartupGate>{children}</StartupGate>
      </body>
    </html>
  );
}
