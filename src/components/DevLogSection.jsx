"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const POSTS = [
  {
    title: "Never Trust, Always Verify: Building a Zero-Trust Network Simulator",
    stack: "Spring Boot · Angular · PostgreSQL",
    tag: "Security",
    href: "/blog/zero-trust-network-simulator",
    image: "/blog/zero-trust-network.jpg",
  },
  {
    title: "How I Shipped the Orio OMS Flutter App to the Play Store",
    stack: "Flutter · Firebase · Play Store",
    tag: "Mobile",
    href: "/blog/orio-oms-play-store",
    image: "/blog/orio-oms-play-store.jpg",
  },
  {
    title: "Building a Multi-Tenant SaaS Backend with Laravel & Docker",
    stack: "Laravel · Docker · SaaS",
    tag: "Backend",
    href: "/blog/multi-tenant-saas-laravel-docker",
    image: "/blog/multi-tenant-saas.jpg",
  },
  {
    title: "Blockchain Order Management: PostgreSQL Meets Hyperledger Fabric",
    stack: "Hyperledger · PostgreSQL · Node.js",
    tag: "Blockchain",
    href: "/blog/blockchain-order-management",
    image: "/blog/blockchain-orders.jpg",
  },
];

export function DevLogSection() {
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const ringRef = useRef(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      const pin = pinRef.current;

      gsap.to(ringRef.current, {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      const getScrollDistance = () =>
        Math.max(track.scrollWidth - window.innerWidth, 0);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          id: "blog-horizontal",
          trigger: pin,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const imgs = Array.from(track.querySelectorAll("img"));
      const refresh = () => ScrollTrigger.refresh();
      imgs.forEach((img) => {
        if (!img.complete) img.addEventListener("load", refresh, { once: true });
      });
      window.addEventListener("load", refresh);

      return () => window.removeEventListener("load", refresh);
    },
    { scope: pinRef }
  );

  return (
    <>
      <section
        id="blog"
        className="relative flex min-h-screen items-center bg-background px-[6vw] transition-colors duration-300"
      >
        <div className="grid w-full items-center gap-16 md:grid-cols-2">
          <div>
            <p className="mb-3 font-poppins text-sm text-foreground/50">
              Dev Log
            </p>
            <h2 className="font-pm text-6xl font-semibold leading-[1.05] text-foreground md:text-7xl">
              Notes from
              <br />
              shipping.
            </h2>
            <p className="mt-8 max-w-sm font-poppins text-foreground/60">
              Technical write-ups from real projects — Flutter launches,
              zero-trust systems, multi-tenant backends, and blockchain-backed
              orders.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <CircularBadge ringRef={ringRef} />
          </div>
        </div>
      </section>

      <section
        ref={pinRef}
        className="blog-pin relative h-screen overflow-hidden bg-background transition-colors duration-300"
      >
        <div
          ref={trackRef}
          className="blog-track flex h-full w-max items-start gap-8 px-[8vw] pl-[40vw] pt-[16vh] md:pl-[50vw] md:pt-[18vh] pr-[40vw] md:pr-[50vw]"
        >
          {POSTS.map((post) => (
            <PostCard key={post.href} {...post} />
          ))}
          <PostCard morePosts />
        </div>
      </section>
    </>
  );
}

function CircularBadge({ ringRef }) {
  return (
    <div className="relative h-[280px] w-[280px] shrink-0">
      <svg
        ref={ringRef}
        viewBox="0 0 280 280"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id="blogBadgeCirclePath"
            d="M 140,140 m -110,0 a 110,110 0 1,1 220,0 a 110,110 0 1,1 -220,0"
          />
        </defs>
        <text
          fill="var(--foreground)"
          fontSize="17"
          letterSpacing="2"
          className="font-poppins"
        >
          <textPath href="#blogBadgeCirclePath" startOffset="0%">
            Dev Log — Dev Log — Dev Log — Dev Log — Dev Log — Dev Log —
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-pm text-4xl font-bold text-foreground">
          {POSTS.length}
        </span>
        <span className="mt-2 font-poppins text-sm leading-snug text-foreground/60">
          technical
          <br />
          write-ups
          <br />
          shipped
        </span>
      </div>
    </div>
  );
}

function PostCard({ href, title, stack, tag, image, morePosts }) {
  if (morePosts) {
    return (
      <Link
        href="/blog"
        className="group font-pm flex aspect-[16/10] w-[12vw] max-w-[200px] shrink-0 rotate-180 flex-col items-center justify-center gap-4 border-4 border-foreground bg-transparent text-base font-semibold text-foreground/80 transition-colors duration-300 [writing-mode:vertical-lr] hover:bg-foreground hover:text-background md:max-w-[240px] md:text-2xl md:w-[14vw]"
      >
        View All Posts
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex h-[min(58vh,420px)] w-[70vw] max-w-[420px] shrink-0 flex-col gap-4 md:w-[32vw]"
    >
      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/5">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          draggable={false}
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col">
        <h3 className="line-clamp-3 min-h-[4.5rem] font-pm text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary md:min-h-[5.25rem] md:text-2xl">
          {title}
        </h3>
        <p className="mt-1 truncate font-poppins text-sm text-foreground/60">
          {stack}
        </p>
        <div className="mt-2 flex items-center gap-2 font-poppins text-sm text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {tag}
        </div>
      </div>
    </Link>
  );
}
