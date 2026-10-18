"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  bounceCard,
  bounceUp,
  hoverLift,
  revealContainer,
  tapPress,
  viewportOnce,
} from "@/lib/motion";

function BodyBlock({ block, index }) {
  const delay = Math.min(index * 0.04, 0.4);

  if (block.type === "h2") {
    return (
      <motion.h2
        variants={bounceUp}
        className="mt-12 font-pm text-2xl font-semibold text-foreground sm:text-3xl"
      >
        {block.text}
      </motion.h2>
    );
  }

  if (block.type === "h3") {
    return (
      <motion.h3
        variants={bounceUp}
        className="mt-8 font-pm text-xl font-semibold text-foreground"
      >
        {block.text}
      </motion.h3>
    );
  }

  if (block.type === "ul" || block.type === "ol") {
    const List = block.type === "ul" ? "ul" : "ol";
    return (
      <motion.div variants={bounceUp}>
        <List
          className={`mt-4 space-y-2 font-ter text-foreground/70 ${
            block.type === "ul" ? "list-disc pl-5" : "list-decimal pl-5"
          }`}
        >
          {block.items.map((item) => (
            <li key={item} className="leading-relaxed">
              {item}
            </li>
          ))}
        </List>
      </motion.div>
    );
  }

  if (block.type === "pre") {
    return (
      <motion.pre
        variants={bounceCard}
        className="mt-6 overflow-x-auto rounded-xl border border-foreground/10 bg-primary-dark px-4 py-4 font-mono text-sm leading-relaxed text-white/90"
      >
        <code>{block.code}</code>
      </motion.pre>
    );
  }

  return (
    <motion.p
      variants={bounceUp}
      transition={{ delay }}
      className="mt-5 font-ter text-base leading-relaxed text-foreground/70 sm:text-lg"
    >
      {block.text}
    </motion.p>
  );
}

export function BlogArticle({ post, prevPost, nextPost }) {
  return (
    <main className="min-h-screen bg-background px-[4vw] py-20 transition-colors duration-300">
      <article className="mx-auto max-w-3xl">
        <motion.div
          variants={revealContainer}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={bounceUp}>
            <Link
              href="/blog"
              className="group mb-12 inline-flex items-center gap-2 font-poppins text-lg text-foreground/60 transition-colors hover:text-foreground"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>{" "}
              All posts
            </Link>
          </motion.div>

          <motion.p
            variants={bounceUp}
            className="mb-3 font-ter text-sm uppercase tracking-wide text-foreground/50"
          >
            Dev log · {post.category}
          </motion.p>

          <motion.div variants={bounceUp} className="mb-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-foreground/10 px-2.5 py-0.5 font-ter text-[11px] text-foreground/55"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.h1
            variants={bounceUp}
            className="font-pm text-4xl font-semibold leading-tight text-foreground sm:text-5xl md:text-6xl"
          >
            {post.title}
          </motion.h1>

          <motion.p
            variants={bounceUp}
            className="mt-5 flex flex-wrap items-center gap-2 font-ter text-sm text-foreground/50"
          >
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span aria-hidden>·</span>
            <span>{post.readTime}</span>
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-10"
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {post.body.map((block, i) => (
            <BodyBlock key={`${block.type}-${i}`} block={block} index={i} />
          ))}
        </motion.div>

        {post.links?.length > 0 && (
          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-14 flex flex-wrap gap-3"
          >
            {post.links.map((link) => (
              <motion.a
                key={link.href}
                variants={bounceCard}
                whileHover={hoverLift}
                whileTap={tapPress}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2 font-ter text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>
            ))}
          </motion.div>
        )}

        <motion.footer
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-20 flex flex-col gap-6 border-t border-foreground/10 pt-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <motion.div variants={bounceUp}>
            <Link
              href="/blog"
              className="font-ter text-sm font-semibold text-foreground/60 transition-colors hover:text-primary"
            >
              ← All posts
            </Link>
          </motion.div>
          <motion.div variants={bounceUp} className="flex flex-wrap gap-4">
            {prevPost && (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group inline-flex items-center gap-1 font-ter text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                Previous
              </Link>
            )}
            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group inline-flex items-center gap-1 font-ter text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                Next
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
            <Link
              href="/"
              onClick={() => {
                if (typeof window !== "undefined") {
                  sessionStorage.setItem("scrollToSection", "contact");
                }
              }}
              className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 font-ter text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.footer>
      </article>
    </main>
  );
}
