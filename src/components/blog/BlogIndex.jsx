"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  bounceCard,
  bounceUp,
  hoverLift,
  revealContainer,
  tapPress,
  viewportOnce,
} from "@/lib/motion";

export function BlogIndex({ posts }) {
  return (
    <main className="min-h-screen bg-background px-[4vw] py-20 transition-colors duration-300">
      <motion.div
        className="mx-auto max-w-6xl"
        variants={revealContainer}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={bounceUp}>
          <Link
            href="/"
            onClick={() => {
              if (typeof window !== "undefined") {
                sessionStorage.setItem("scrollToSection", "blog");
              }
            }}
            className="group mb-12 inline-flex items-center gap-2 font-poppins text-lg text-foreground/60 transition-colors hover:text-foreground"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>{" "}
            Back to home
          </Link>
        </motion.div>

        <motion.p
          variants={bounceUp}
          className="mb-3 font-ter text-sm text-foreground/50"
        >
          Dev Log
        </motion.p>
        <motion.h1
          variants={bounceUp}
          className="font-pm text-5xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl"
        >
          Notes from shipping.
        </motion.h1>
        <motion.p
          variants={bounceUp}
          className="mt-4 max-w-xl font-ter text-foreground/55"
        >
          Technical write-ups from real projects — Flutter launches, zero-trust
          systems, multi-tenant backends, and blockchain-backed orders.
        </motion.p>

        <motion.div
          variants={revealContainer}
          className="mt-14 grid gap-4 md:grid-cols-2"
        >
          {posts.map((post) => (
            <motion.div key={post.slug} variants={bounceCard}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-foreground/10 bg-primary-light/30 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-primary-light/65"
              >
                <motion.div
                  whileHover={hoverLift}
                  whileTap={tapPress}
                  className="flex h-full flex-col"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-foreground/10 px-2.5 py-0.5 font-ter text-[11px] uppercase tracking-wide text-primary">
                      {post.category}
                    </span>
                    <time
                      dateTime={post.date}
                      className="font-ter text-xs uppercase tracking-wide text-foreground/45"
                    >
                      {post.dateLabel}
                    </time>
                  </div>
                  <h2 className="font-pm text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 font-ter text-sm leading-relaxed text-foreground/60">
                    {post.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-foreground/10 px-2.5 py-0.5 font-ter text-[11px] text-foreground/55"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 font-ter text-sm font-semibold text-primary">
                    Read
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}
