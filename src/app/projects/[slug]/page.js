import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";
import { buildProjectJsonLd } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const url = absoluteUrl(`/projects/${project.slug}`);
  const image = absoluteUrl(project.image);
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${project.title} | ${SITE_NAME}`,
      description: project.description,
      url,
      images: [{ url: image, alt: `${project.title} preview` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${SITE_NAME}`,
      description: project.description,
      images: [image],
    },
    keywords: [project.title, project.tag, project.stack, SITE_NAME, "portfolio"],
  };
}

function Section({ title, children }) {
  return (
    <section className="mt-16">
      <h2 className="font-pm text-2xl font-semibold text-foreground sm:text-3xl">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const {
    title,
    stack,
    tag,
    description,
    overview,
    role,
    features,
    technicalHighlights,
    architecture,
    challenges,
    learning,
    gallery,
    githubUrl,
    liveUrl,
  } = project;

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const prevProject = PROJECTS[currentIndex - 1];
  const nextProject = PROJECTS[currentIndex + 1];

  const jsonLd = buildProjectJsonLd(project);

  return (
    <main className="min-h-screen bg-background px-[4vw] py-20 transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl">
        {/* Back link */}
        <Link
          href="/"
          className="group mb-20 inline-flex items-center gap-2 font-poppins text-lg text-foreground/60 transition-colors duration-300 hover:text-foreground"
        >
          <span className="group-hover:-translate-x-1 duration-300 transition-transform">←</span> Back to home
        </Link>

        {/* Hero Section - Image on right, text on left */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column - Text content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <p className="mb-3 font-poppins text-sm uppercase tracking-wide text-foreground/50">
              {tag}
            </p>
            <h1 className="font-pm text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-xl font-poppins text-foreground/60">
              {stack}
            </p>

            <p className="mt-6 max-w-2xl font-poppins leading-relaxed text-foreground/80">
              {description}
            </p>

            {/* Links */}
            <div className="mt-8 flex flex-wrap gap-4">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-full bg-primary hover:bg-transparent border-foreground/20 border-2 transition-all duration-300 px-6 py-3 font-poppins text-sm font-semibold text-primary-foreground "
                >
                  Live site <ArrowRight className="ml-2 inline h-5 w-5 transition-transform group-hover:-rotate-45" />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-full border-2 border-foreground/20 px-6 py-3  font-poppins text-sm font-medium text-foreground transition-all duration-300 hover:bg-foreground/5"
                >
                  View on GitHub <ArrowRight className="ml-2 inline h-5 w-5 transition-transform group-hover:-rotate-45" />
                </a>
              )}
            </div>
          </div>

          {/* Right column - Image */}
          <div className="order-1 lg:order-2">
            {project.image && (
              <div className="sticky top-20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${title} preview`}
                  className="w-full rounded-2xl border border-white/10 object-cover shadow-2xl lg:max-h-[500px]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Rest of the content with wider layout */}
        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-3">
          {/* Main content - takes 2/3 of the space */}
          <div className="lg:col-span-2">
            {/* Overview */}
            {overview && (
              <Section title="Overview">
                <p className="max-w-3xl font-poppins leading-relaxed text-foreground/70">
                  {overview}
                </p>
              </Section>
            )}

            {/* Role */}
            {role && (
              <Section title="My Role">
                <p className="max-w-3xl font-poppins leading-relaxed text-foreground/70">
                  {role}
                </p>
              </Section>
            )}

            {/* Features */}
            {features?.length > 0 && (
              <Section title="Key Features">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {features.map((feature) => (
                    <div
                      key={feature.title}
                      className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6 transition-colors hover:border-foreground/20"
                    >
                      <h3 className="font-pm text-base font-medium text-foreground">
                        {feature.title}
                      </h3>
                      <p className="mt-2 font-poppins text-sm leading-relaxed text-foreground/60">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* Challenges */}
            {challenges?.length > 0 && (
              <Section title="Challenges & Solutions">
                <div className="flex flex-col gap-6">
                  {challenges.map((challenge) => (
                    <div
                      key={challenge.title}
                      className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6"
                    >
                      <h3 className="font-pm text-base font-medium text-foreground">
                        {challenge.title}
                      </h3>
                      <p className="mt-2 max-w-3xl font-poppins text-sm leading-relaxed text-foreground/60">
                        {challenge.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* Learning */}
            {learning && (
              <Section title="What I Learned">
                <p className="max-w-3xl font-poppins leading-relaxed text-foreground/70">
                  {learning}
                </p>
              </Section>
            )}

            {/* Gallery */}
            {gallery?.length > 0 && (
              <Section title="Gallery">
                <div className="grid grid-cols-1 gap-6">
                  {gallery.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src + i}
                      src={src}
                      alt={`${title} screenshot ${i + 1}`}
                      className="w-full rounded-2xl border border-white/10 object-cover shadow-lg"
                    />
                  ))}
                </div>
              </Section>
            )}
          </div>

          {/* Sidebar - takes 1/3 of the space */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-8">
              {/* Technical Highlights */}
              {technicalHighlights?.length > 0 && (
                <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6">
                  <h3 className="font-pm text-lg font-semibold text-foreground">
                    Tech Stack
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {technicalHighlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-foreground/15 px-4 py-1.5 font-poppins text-xs text-foreground/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Architecture */}
              {architecture && Object.keys(architecture).length > 0 && (
                <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6">
                  <h3 className="font-pm text-lg font-semibold text-foreground">
                    Architecture
                  </h3>
                  <div className="mt-4 space-y-4">
                    {Object.entries(architecture).map(([key, value]) => (
                      <div key={key} className="border-l-2 border-primary/40 pl-4">
                        <h4 className="font-pm text-sm font-medium capitalize text-foreground">
                          {key}
                        </h4>
                        <p className="mt-1.5 font-poppins text-sm leading-relaxed text-foreground/60">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Prev / Next navigation */}
        {(prevProject || nextProject) && (
          <div className="mt-20 flex items-center justify-between border-t border-foreground/10 pt-8">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="font-poppins text-sm text-foreground/60 transition-colors hover:text-foreground"
              >
                ← {prevProject.title}
              </Link>
            ) : (
              <span />
            )}
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="font-poppins text-sm text-foreground/60 transition-colors hover:text-foreground"
              >
                {nextProject.title} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        )}
      </div>
    </main>
  );
}