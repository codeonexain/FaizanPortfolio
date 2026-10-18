import { BlogIndex } from "@/components/blog/BlogIndex";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata = {
  title: "Dev Log",
  description:
    "Technical write-ups by Faizan Basheer — Flutter launches, zero-trust systems, multi-tenant SaaS, and blockchain order management.",
  alternates: { canonical: absoluteUrl("/blog") },
  openGraph: {
    title: `Dev Log | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/blog"),
  },
};

export default function BlogPage() {
  const posts = getAllPosts().map(
    ({ slug, title, summary, date, dateLabel, category, tags, readTime }) => ({
      slug,
      title,
      summary,
      date,
      dateLabel,
      category,
      tags,
      readTime,
    })
  );
  return <BlogIndex posts={posts} />;
}
