import { getAllPosts } from "@/lib/posts";
import { PROJECTS } from "@/lib/projects";
import {
  absoluteUrl,
  PERSON_EMAIL,
  PERSON_JOB_TITLE,
  PERSON_KNOWS_ABOUT,
  PERSON_NAME,
  PERSON_PHONE,
  PERSON_SAME_AS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from "@/lib/site";

export function buildHomeJsonLd() {
  const personId = absoluteUrl("/#person");
  const websiteId = absoluteUrl("/#website");
  const profileId = absoluteUrl("/#profilepage");
  const servicesId = absoluteUrl("/#services");
  const projectsId = absoluteUrl("/#projects");
  const blogId = absoluteUrl("/#blog");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON_NAME,
        alternateName: ["Faizan", "fayzan101"],
        url: absoluteUrl("/"),
        image: {
          "@type": "ImageObject",
          url: absoluteUrl("/profilepic.png"),
          caption: "Faizan Basheer, full stack engineer",
        },
        jobTitle: [PERSON_JOB_TITLE, "Software Engineer", "Flutter Developer"],
        description: SITE_DESCRIPTION,
        email: `mailto:${PERSON_EMAIL}`,
        telephone: PERSON_PHONE,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Karachi",
          addressRegion: "Sindh",
          addressCountry: "PK",
        },
        nationality: "Pakistani",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "FAST NUCES",
          sameAs: "https://www.nu.edu.pk/",
        },
        knowsAbout: PERSON_KNOWS_ABOUT,
        sameAs: [...PERSON_SAME_AS, absoluteUrl("/")],
        worksFor: {
          "@type": "Organization",
          name: "Strug Inc",
          description: "Canadian e-commerce technology company",
        },
        hasOccupation: {
          "@type": "Occupation",
          name: PERSON_JOB_TITLE,
          occupationLocation: {
            "@type": "City",
            name: "Karachi",
          },
          skills:
            "React, Next.js, Node.js, Flutter, FastAPI, PostgreSQL, Docker, AWS, Shopify",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": servicesId,
        name: "Faizan Basheer — Software Engineering Services",
        url: absoluteUrl("/#contact"),
        provider: { "@id": personId },
        areaServed: ["Pakistan", "Remote", "Worldwide"],
        serviceType: [
          "Full stack web development",
          "Flutter mobile app development",
          "Shopify storefront development",
          "Backend API development",
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: absoluteUrl("/#contact"),
          serviceSmsNumber: PERSON_PHONE,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        alternateName: "Faizan Basheer Portfolio",
        url: absoluteUrl("/"),
        description: SITE_DESCRIPTION,
        inLanguage: "en-US",
        publisher: { "@id": personId },
        about: { "@id": personId },
        potentialAction: {
          "@type": "CommunicateAction",
          name: "Contact Faizan Basheer",
          target: absoluteUrl("/#contact"),
        },
      },
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url: absoluteUrl("/"),
        name: SITE_TITLE,
        dateModified: new Date().toISOString().slice(0, 10),
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#aeo-summary", "#blog", ".hero-lede"],
        },
        hasPart: [{ "@id": projectsId }, { "@id": blogId }],
      },
      {
        "@type": "ItemList",
        "@id": projectsId,
        name: "Portfolio Projects",
        description: "Selected web, mobile, and backend projects by Faizan Basheer.",
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/projects/${project.slug}`),
          name: project.title,
          description: project.description,
        })),
      },
      {
        "@type": "ItemList",
        "@id": blogId,
        name: "Dev Log",
        description:
          "Technical write-ups by Faizan Basheer on shipping production software.",
        numberOfItems: getAllPosts().length,
        itemListElement: getAllPosts().map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/blog/${post.slug}`),
          name: post.title,
          description: post.summary,
        })),
      },
    ],
  };
}

export function buildProjectJsonLd(project) {
  const pageUrl = absoluteUrl(`/projects/${project.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: project.title,
        description: project.description,
        url: project.liveUrl || pageUrl,
        applicationCategory: "DeveloperApplication",
        operatingSystem: project.tag === "mobile" ? "Android, iOS" : "Web",
        author: {
          "@type": "Person",
          name: PERSON_NAME,
          url: absoluteUrl("/"),
        },
        ...(project.liveUrl
          ? {
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
                url: project.liveUrl,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: absoluteUrl("/#projects"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: `${project.title} | ${SITE_NAME}`,
        description: project.description,
        isPartOf: { "@id": absoluteUrl("/#website") },
        about: { "@id": absoluteUrl("/#person") },
      },
    ],
  };
}
