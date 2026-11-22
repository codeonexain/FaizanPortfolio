"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp
} from "react-icons/fa";
import {
  PERSON_EMAIL,
  PERSON_NAME,
  PERSON_PHONE_DISPLAY,
  PERSON_WHATSAPP_URL,
} from "@/lib/site";

const LINKS = [
  { icon: FaWhatsapp, href: PERSON_WHATSAPP_URL, label: "WhatsApp" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/faizan-basheer", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/fayzan101", label: "GitHub" },
];

const SECTION_LINKS = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Projects", id: "projects" },
  { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
];

function goToSection(router, pathname, id) {
  if (pathname === "/") {
    const el = document.getElementById(id);
    if (!el) return;
    const navbar = document.querySelector("nav");
    const navbarHeight = navbar ? navbar.offsetHeight : 80;
    const top =
      el.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 10;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
    return;
  }
  sessionStorage.setItem("scrollToSection", id);
  router.push("/");
}

export function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <footer id="footer"className="sticky bottom-0 z-0 flex min-h-[60vh] sm:min-h-[75vh] flex-col justify-between bg-primary-dark px-4 sm:px-6 md:px-10 lg:px-16 py-6 sm:py-8 md:py-10 text-white">
      {/* ===================== top row ===================== */}
      <div className="flex flex-col sm:flex-row items-start justify-between gap-6 sm:gap-10">
        <div className="w-full sm:w-auto">
          <p className="font-ter text-[10px] sm:text-xs uppercase tracking-widest text-white/40">
            Connect
          </p>
          <nav className="mt-2 flex flex-wrap gap-3 font-ter text-[10px] uppercase tracking-wide text-white/45 sm:text-xs" aria-label="Footer">
            {SECTION_LINKS.map(({ label, id }) => (
              <a
                key={id}
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  goToSection(router, pathname, id);
                }}
                className="hover:text-primary transition-colors"
              >
                {label}
              </a>
            ))}
            <a href="/blog" className="hover:text-primary transition-colors">
              Blog
            </a>
            <a href="/llms.txt" className="hover:text-primary transition-colors">llms.txt</a>
          </nav>
          <div className="mt-3 sm:mt-5 flex flex-wrap items-center gap-3 sm:gap-5">
            {LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-white/70 transition-all duration-300 hover:text-primary hover:scale-110"
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        <div className="text-left sm:text-right w-full sm:w-auto">
          <p className="font-ter text-[10px] sm:text-xs uppercase tracking-widest text-white/40">
            Say hello,
          </p>
          <a
            href={`mailto:${PERSON_EMAIL}`}
            className="mt-2 sm:mt-3 block font-ter text-base sm:text-lg md:text-xl font-semibold hover:text-primary transition-colors duration-300 break-all"
          >
            {PERSON_EMAIL}
          </a>
          <a
            href={PERSON_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 sm:mt-1 block font-poppins text-xs sm:text-sm text-white/60 transition-colors duration-300 hover:text-white"
          >
            {PERSON_PHONE_DISPLAY}
          </a>
          <a
            href={`mailto:${PERSON_EMAIL}`}
            className="group mt-3 sm:mt-5 inline-flex items-center gap-2 rounded-sm px-3 sm:px-4 py-1.5 sm:py-2 border border-background/80 text-background/80 font-ter text-[10px] sm:text-xs font-semibold uppercase tracking-wide transition-all duration-300 hover:bg-primary hover:text-white hover:border-primary"
          >
            Let&apos;s talk
            <span aria-hidden className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>

      {/* ===================== giant name ===================== */}
      <h2 className="mt-12 sm:mt-16 select-none font-pm text-[12vw] sm:text-[15vw] md:text-[13vw] lg:text-[11vw] xl:text-[9vw] font-bold leading-[0.85] tracking-tight break-words">
        {PERSON_NAME}
      </h2>

      {/* ===================== bottom row ===================== */}
      <p className="mt-4 sm:mt-6 font-ter text-[10px] sm:text-xs text-white/30 text-center sm:text-left">
        © {new Date().getFullYear()} {PERSON_NAME} — All rights reserved.
      </p>
    </footer>
  );
}
