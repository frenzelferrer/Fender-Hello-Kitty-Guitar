'use client';

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import type { MouseEvent } from 'react';
import { useState } from 'react';

function scrollToId(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const element = document.getElementById(id);

  if (!element) return;

  event.preventDefault();
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={false}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: 'easeOut',
      }}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-5"
    >
      <div
        className={[
          'mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2.5 transition-all duration-300 sm:px-4',
          isScrolled
            ? 'border-white/12 bg-[rgba(14,9,18,0.62)] shadow-[0_10px_45px_rgba(0,0,0,0.22)] backdrop-blur-xl'
            : 'border-white/8 bg-[rgba(14,9,18,0.18)] backdrop-blur-md',
        ].join(' ')}
      >
        <a
          href="#hero"
          className="inline-flex min-w-0 items-center gap-3 rounded-full px-2 py-1 text-left text-[#fff7fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[radial-gradient(circle_at_30%_30%,rgba(255,79,163,0.95),rgba(245,154,194,0.4)_55%,rgba(255,255,255,0.08)_100%)] text-[11px] font-bold tracking-[0.18em] text-white">
            HK
          </span>

          <span className="min-w-0">
            <span className="block truncate text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55">
              Product Hero
            </span>
            <span className="block truncate text-sm font-semibold text-[#fff7fb] sm:text-[15px]">
              Fender Hello Kitty Electric Guitar
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          <a
            href="#details"
            onClick={(event) => scrollToId(event, 'details')}
            className="rounded-full px-4 py-2 text-sm font-medium text-white/68 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            Details
          </a>
          <a
            href="#gallery"
            onClick={(event) => scrollToId(event, 'gallery')}
            className="rounded-full px-4 py-2 text-sm font-medium text-white/68 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            Gallery
          </a>
        </nav>

        <a
          href="#details"
          onClick={(event) => scrollToId(event, 'details')}
          className="inline-flex items-center gap-2 rounded-full border border-[#ff4fa3]/25 bg-[#ff4fa3] px-4 py-2 text-sm font-semibold text-[#fff7fb] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7fb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#23111f]"
        >
          <span className="hidden sm:inline">Explore Details</span>
          <span className="sm:hidden">Explore</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </motion.header>
  );
}