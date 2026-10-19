'use client';
import { useEffect, useState, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ArrowUpRight,
  Mail,
  Phone,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { links, BRAND_FIRST, BRAND_SECOND } from './data';

function navHref(link) {
  const id = link.toLowerCase();
  return id === 'blog' ? '/blog' : '/';
}

function scrollToSection(targetId) {
  const targetElement = document.getElementById(targetId);
  if (!targetElement) return false;

  const navbar = document.querySelector('nav');
  const navbarHeight = navbar ? navbar.offsetHeight : 80;
  const targetPosition =
    targetElement.getBoundingClientRect().top +
    window.pageYOffset -
    navbarHeight -
    10;

  window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  window.history.replaceState(
    null,
    '',
    window.location.pathname + window.location.search
  );
  return true;
}

// ============================================================
// CONSTANTS
// ============================================================

const SCROLL_THRESHOLD = 80;
const MOBILE_BREAKPOINT = 768;
const MARGIN = 14;
const BAR_HEIGHT = 64;

const shapeTransition = { type: 'spring', stiffness: 320, damping: 32, mass: 0.9, duration: 0.5, ease: [0.4, 0, 0.2, 1] };
const fadeTransition = { duration: 0.2, ease: [0.4, 0, 0.2, 1] };

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  // ==========================================================
  // STATE
  // ==========================================================

  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [scrolled, setScrolled] = useState(false);
  const [manuallyOpened, setManuallyOpened] = useState(false);

  const isMobile = viewport.w > 0 && viewport.w < MOBILE_BREAKPOINT;

  // ==========================================================
  // EFFECTS
  // ==========================================================

  // Track viewport size
  useEffect(() => {
    const measure = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Track scroll position
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const isScrolled = window.scrollY > SCROLL_THRESHOLD;
        setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
        if (!isScrolled && !isMobile) setManuallyOpened(false);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMobile]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobile && manuallyOpened) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMobile, manuallyOpened]);

  // ==========================================================
  // SMOOTH SCROLL FUNCTION
  // ==========================================================

  const smoothScroll = useCallback(
    (e, link) => {
      e.preventDefault();
      const targetId = link.toLowerCase();

      if (manuallyOpened) {
        setManuallyOpened(false);
      }

      if (targetId === 'blog') {
        router.push('/blog');
        return;
      }

      const run = () => {
        if (pathname !== '/') {
          sessionStorage.setItem('scrollToSection', targetId);
          router.push('/');
          return;
        }
        scrollToSection(targetId);
      };

      setTimeout(run, manuallyOpened ? 300 : 0);
    },
    [manuallyOpened, pathname, router]
  );

  // Scroll to a section after navigating home (no hash in the URL)
  useEffect(() => {
    if (pathname !== '/') return;
    const targetId = sessionStorage.getItem('scrollToSection');
    if (!targetId) return;
    sessionStorage.removeItem('scrollToSection');
    const timer = setTimeout(() => scrollToSection(targetId), 80);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Strip any legacy hash from the address bar
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search
    );
  }, [pathname]);

  // ==========================================================
  // DERIVED STATE
  // ==========================================================

  const showCollapsedCircle = scrolled && !manuallyOpened;
  const showFullScreenMobile = isMobile && manuallyOpened;
  const showHorizontalContent = !showCollapsedCircle && !showFullScreenMobile;
  const showLinksInline = showHorizontalContent && !isMobile;
  const iconVisible = isMobile || scrolled;

  // ==========================================================
  // ANIMATION CONFIGURATIONS
  // ==========================================================

  const box = showCollapsedCircle
    ? { top: MARGIN, left: MARGIN, width: BAR_HEIGHT, height: BAR_HEIGHT, borderRadius: 999 }
    : showFullScreenMobile
      ? {
        top: 0,
        left: 0,
        width: viewport.w,
        height: viewport.h,
        borderRadius: 0,
        transition: {
          type: 'spring',
          stiffness: 320,
          damping: 32,
          mass: 0.9,
          duration: 0.5,
          ease: [0.4, 0, 0.2, 1],
          width: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
          height: { delay: 0.3, duration: 0.3, ease: [0.4, 0, 0.2, 1] },
          top: { delay: 0.1, duration: 0.3, ease: [0.4, 0, 0.2, 1] },
          left: { delay: 0.2, duration: 0.3, ease: [0.4, 0, 0.2, 1] },
          borderRadius: { delay: 0.2, duration: 0.3, ease: [0.4, 0, 0.2, 1] },
        }
      }
      : {
        top: MARGIN,
        left: MARGIN,
        // Avoid 0→full-width jump before measure (big CLS)
        width:
          viewport.w > 0
            ? Math.max(viewport.w - MARGIN * 3, BAR_HEIGHT)
            : `calc(100vw - ${MARGIN * 3}px)`,
        height: BAR_HEIGHT,
        borderRadius: 999,
      };

  const contentKey = showFullScreenMobile
    ? 'full'
    : showHorizontalContent
      ? showLinksInline
        ? 'pill'
        : 'compact'
      : null;

  // ==========================================================
  // Animated Link Component
  // ==========================================================
  function AnimatedLink({ text, href, size = 16 }) {
    const letters = text.split('');
    return (
      <span
        style={{ fontSize: size }}
        className="relative transition-colors font-bold font-pm uppercase duration-300 group overflow-hidden flex items-center max-h-min py-0"
      >
        <span className="absolute">
          {letters.map((letter, index) => (
            <span
              key={`top-${index}`}
              className="inline-block transition-all text-foreground duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[120%]"
              style={{
                transitionDelay: `${index * 30}ms`,
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </span>
        {letters.map((letter, index) => (
          <span
            key={`bottom-${index}`}
            className="inline-block transition-all text-foreground duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0 translate-y-[120%]"
            style={{
              transitionDelay: `${index * 30}ms`,
            }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        ))}
      </span>
    );
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <motion.nav
      onClick={() => showCollapsedCircle && setManuallyOpened(true)}
      initial={false}
      animate={box}
      transition={shapeTransition}
      className={`fixed z-50 overflow-hidden bg-background text-foreground ${((showCollapsedCircle || manuallyOpened) ? 'shadow-[0_1px_8px_0_theme(colors.foreground/10%)] border border-foreground/20' : '')} backdrop-blur-md`}
      style={{
        cursor: showCollapsedCircle ? 'pointer' : 'default',
        willChange: 'width, height, top, left, border-radius, box-shadow',
      }}
    >
      {/* ==========================================================
          ICON TOGGLE (Hamburger / Close)
          ========================================================== */}

      <div className="absolute left-0 top-0 z-20 flex h-16 w-16 flex-shrink-0 items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          {iconVisible && !manuallyOpened && (
            <motion.button
              key="hamburger"
              aria-label="Open menu"
              onClick={(e) => {
                e.stopPropagation();
                setManuallyOpened(true);
              }}
              initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
              transition={fadeTransition}
              className="flex h-16 w-16 items-center justify-center rounded-full text-foreground"
            >
              <Menu size={25} strokeWidth={2.4} />
            </motion.button>
          )}

          {iconVisible && manuallyOpened && (
            <motion.button
              key="close"
              aria-label="Close menu"
              onClick={(e) => {
                e.stopPropagation();
                setManuallyOpened(false);
              }}
              initial={{ opacity: 0, scale: 0.5, rotate: 45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: -45 }}
              transition={fadeTransition}
              whileHover={{ backgroundColor: 'var(--hover-bg)' }}
              className="flex h-10 w-10 items-center justify-center rounded-full text-foreground"
            >
              <X size={25} strokeWidth={2.4} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ==========================================================
          CONTENT
          ========================================================== */}

      <AnimatePresence initial={false}>
        {/* ----- Mobile Full-Screen Menu ----- */}

        {contentKey === 'full' && (
          <motion.div
            key="full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{
              ...fadeTransition,
              delay: 0.3
            }}
            className="flex h-full w-full flex-col bg-background"
          >
            {/* Header */}
            <div className="flex items-center" style={{ height: BAR_HEIGHT, paddingLeft: 64, paddingRight: 20 }}>
              <span className="text-xl font-pm font-bold text-foreground">{BRAND_FIRST}</span>
              <span className="text-xl font-pm font-bold text-primary">{BRAND_SECOND}</span>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-1 flex-col items-start px-6 md:px-8 justify-center gap-2">
              {links.map((link, index) => (
                <motion.a
                  key={link}
                  href={navHref(link)}
                  onClick={(e) => smoothScroll(e, link)}
                  className="text-[clamp(2.5rem,10vw,4rem)] hover:text-primary font-semibold uppercase tracking-tighter text-foreground transition-all duration-300 hover:pl-4 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.3 + (index * 0.08),
                    duration: 0.4,
                    ease: [0.4, 0, 0.2, 1]
                  }}
                >
                  {link}
                </motion.a>
              ))}
              <motion.a
                key="Resume"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[clamp(2.5rem,10vw,4rem)] hover:text-primary font-semibold uppercase tracking-tighter text-foreground transition-all duration-300 hover:pl-4 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + (links.length * 0.08),
                  duration: 0.4,
                  ease: [0.4, 0, 0.2, 1]
                }}
              >
                <span className="relative z-10">Resume</span>
              </motion.a>
            </nav>

            {/* Social Links */}
            <motion.div
              className="flex flex-col items-center gap-6 pb-10 px-6 md:px-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3 + (links.length * 0.08),
                duration: 0.4,
                ease: [0.4, 0, 0.2, 1]
              }}
            >
              {/* Social Links */}
              <div className="flex items-center gap-6">
                <a
                  href="https://github.com/fayzan101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground transition-all duration-300 hover:text-primary hover:scale-110"
                  aria-label="GitHub"
                >
                  <FaGithub size={22} />
                </a>
                <a
                  href="https://www.linkedin.com/in/faizan-basheer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground transition-all duration-300 hover:text-primary hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={22} />
                </a>
                <a
                  href="mailto:faizanbasheer38@gmail.com"
                  className="text-foreground transition-all duration-300 hover:text-primary hover:scale-110"
                  aria-label="Email"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = 'mailto:faizanbasheer38@gmail.com';
                  }}
                >
                  <Mail size={22} />
                </a>
                <a
                  href="tel:+923329874805"
                  className="text-foreground transition-all duration-300 hover:text-primary hover:scale-110"
                  aria-label="Phone"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = 'tel:+923329874805';
                  }}
                >
                  <Phone size={22} />
                </a>
              </div>

              {/* Contact Info - Email & Phone as Text */}
              <div className="flex flex-col sm:flex-row items-center gap-2 text-sm text-foreground/60">
                <a
                  href="mailto:faizanbasheer38@gmail.com"
                  className="flex items-center gap-2 transition-all duration-300 hover:text-primary hover:translate-x-1"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = 'mailto:faizanbasheer38@gmail.com';
                  }}
                >
                  <Mail size={14} />
                  <span>faizanbasheer38@gmail.com</span>
                </a>
                <span className="hidden sm:inline text-foreground/20">|</span>
                <a
                  href="tel:+923329874805"
                  className="flex items-center gap-2 transition-all duration-300 hover:text-primary hover:translate-x-1"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = 'tel:+923329874805';
                  }}
                >
                  <Phone size={14} />
                  <span>+92 332 9874805</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ----- Desktop Pill Menu ----- */}

        {contentKey === 'pill' && (
          <motion.div
            key="pill"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fadeTransition}
            className="flex h-full items-center justify-between gap-6 whitespace-nowrap"
            style={{ paddingLeft: iconVisible ? 64 : 36, paddingRight: 18 }}
          >
            {/* Brand */}
            <div className="flex flex-shrink-0 items-center">
              <span className="text-2xl font-bold font-pm text-foreground">{BRAND_FIRST}</span>
              <span className="text-2xl font-bold font-pm text-primary">{BRAND_SECOND}</span>
            </div>

            {/* Navigation Links */}
            <ul className="flex flex-1 list-none items-center justify-center gap-8 relative left-2 top-[1px]">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={navHref(link)}
                    onClick={(e) => smoothScroll(e, link)}
                    className="text-sm font-semibold text-foreground tracking-wider transition-colors hover:text-primary"
                  >
                    <AnimatedLink text={link} href={navHref(link)} size={16} />
                  </a>
                </li>
              ))}
            </ul>

            {/* Resume Button - Desktop Ghost Pill */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground relative transition-colors font-bold font-pm uppercase duration-300 group overflow-hidden flex items-center max-h-min py-0"
            >
              <span>Resume</span>
              <ArrowUpRight size={16} className="ml-1 min-w-4 relative -left-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-foreground transition-transform duration-300 group-hover:scale-x-100 scale-x-0 origin-left"></span>
            </a>
          </motion.div>
        )}

        {/* ----- Compact Mobile Menu (scrolled, no links) ----- */}

        {contentKey === 'compact' && (
          <motion.div
            key="compact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fadeTransition}
            className="flex h-full items-center whitespace-nowrap"
            style={{ paddingLeft: 64, paddingRight: 20 }}
          >
            <span className="text-xl font-bold font-pm text-foreground">{BRAND_FIRST}</span>
            <span className="ml-2 text-xl font-bold font-pm text-primary">{BRAND_SECOND}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}