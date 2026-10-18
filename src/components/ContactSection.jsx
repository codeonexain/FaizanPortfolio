"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PERSON_EMAIL, PERSON_WHATSAPP_URL } from "@/lib/site";

function Highlight({ children }) {
  return (
    <span className="relative isolate inline-block whitespace-nowrap">
      <span
        aria-hidden
        className="absolute h-1/3 top-1/2 inset-x-0 -inset-y-0.5 -z-10 origin-left scale-x-[0.2] bg-primary/45 transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      {children}
    </span>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex min-h-[80vh] items-start justify-center bg-background px-6 pt-34 text-left transition-colors duration-300 sm:px-10 lg:px-20"
    >
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl font-ter text-3xl font-semibold leading-snug text-foreground sm:text-4xl md:text-5xl"
      >
        Want to build something real?{" "}
        <a
          href={`mailto:${PERSON_EMAIL}`}
          className="group font-semibold text-foreground"
        >
          <Highlight>email me</Highlight>
        </a>{" "}
        or{" "}
        <a
          href={PERSON_WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="group font-semibold text-foreground"
        >
          <Highlight>whatsapp me</Highlight>
        <ArrowRight className="ml-1 inline h-8 w-8 sm:h-10 sm:w-10 group-hover:-rotate-z-45 duration-300 transition-transform" />
        </a>{" "}
      </motion.p>
    </section>
  );
}
