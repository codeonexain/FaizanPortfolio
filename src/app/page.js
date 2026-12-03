import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TechMarquee } from "@/components/TechMarquee";
import { AboutMe } from "@/components/AboutMe";
import { ServicesSection } from "@/components/ServicesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { DarkJourneySection } from "@/components/DarkJourneySection";
import { TeamSection } from "@/components/TeamSection";
import { DevLogSection } from "@/components/DevLogSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { buildHomeJsonLd } from "@/lib/seo";
import {
  absoluteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from "@/lib/site";

export const metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "profile",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Full Stack Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl("/og-image.png")],
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="relative z-10 bg-background transition-colors duration-300">
        <Hero />
        <TechMarquee />
        <AboutMe />
        <ServicesSection />
        <DarkJourneySection />
        <ExperienceSection />
        <TeamSection />
        <DevLogSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
