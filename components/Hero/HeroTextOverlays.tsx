'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import type { MouseEvent, RefObject } from 'react';

type HeroTextOverlaysProps = {
  targetRef: RefObject<HTMLElement | null>;
};

function scrollToId(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const element = document.getElementById(id);

  if (!element) return;

  event.preventDefault();
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}

export default function HeroTextOverlays({
  targetRef,
}: HeroTextOverlaysProps) {
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const headlineOpacity = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0, 0.05, 0.24, 0.34],
    reduceMotion ? [1, 1] : [0, 1, 1, 0],
  );
  const headlineY = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0, 0.18, 0.34],
    reduceMotion ? [0, 0] : [28, 0, -24],
  );

  const supportOpacity = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0.12, 0.22, 0.46, 0.58],
    reduceMotion ? [1, 1] : [0, 1, 1, 0],
  );
  const supportX = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0.12, 0.32, 0.58],
    reduceMotion ? [0, 0] : [26, 0, -20],
  );

  const microOpacity = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0.35, 0.5, 0.76, 0.88],
    reduceMotion ? [1, 1] : [0, 1, 1, 0],
  );
  const microY = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0.36, 0.6, 0.88],
    reduceMotion ? [0, 0] : [22, 0, 18],
  );

  const ctaOpacity = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0.55, 0.68, 0.96, 1],
    reduceMotion ? [1, 1] : [0, 1, 1, 0.95],
  );
  const ctaY = useTransform(
    scrollYProgress,
    reduceMotion ? [0, 1] : [0.56, 0.82, 1],
    reduceMotion ? [0, 0] : [26, 0, -10],
  );

  const panelClassName =
    'pointer-events-auto rounded-[1.75rem] border border-white/10 bg-[rgba(9,6,12,0.44)] p-4 shadow-[0_10px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-5 lg:p-6';

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <div className="sticky top-0 h-screen">
        <motion.div
          className="absolute left-4 top-24 w-[min(24rem,calc(100vw-2rem))] sm:left-6 sm:top-28 lg:left-10 lg:top-32 lg:w-[30rem]"
          style={{
            opacity: headlineOpacity,
            y: headlineY,
          }}
        >
          <div className={panelClassName}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f8bfd8] sm:text-[11px]">
              Editorial Launch
            </div>

            <h1 className="max-w-[14ch] text-[clamp(2.5rem,6vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-[#fff7fb]">
              Fender Hello Kitty
              <br />
              Electric Guitar.
            </h1>
          </div>
        </motion.div>

        <motion.div
          className="absolute right-4 top-[28vh] w-[min(22rem,calc(100vw-2rem))] sm:right-6 sm:top-28 lg:right-10 lg:top-32 lg:w-[26rem]"
          style={{
            opacity: supportOpacity,
            x: supportX,
          }}
        >
          <div className={panelClassName}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">
              Product Story
            </p>

            <p className="mt-4 text-lg font-semibold leading-snug text-[#fff7fb] sm:text-xl lg:text-[1.65rem]">
              A playful icon, reimagined as a bold statement instrument.
            </p>

            <p className="mt-4 max-w-[30ch] text-sm leading-6 text-white/68 sm:text-[15px]">
              Designed like a collectible object, styled like a stage piece,
              and presented with the confidence of a modern launch campaign.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-6 left-4 w-[min(21rem,calc(100vw-2rem))] sm:bottom-8 sm:left-6 lg:bottom-10 lg:left-10 lg:w-[25rem]"
          style={{
            opacity: microOpacity,
            y: microY,
          }}
        >
          <div className={panelClassName}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">
              Product Notes
            </p>

            <p className="mt-4 text-sm leading-6 text-white/70 sm:text-[15px]">
              Gloss pink finish · character body graphic · stage-ready
              attitude.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] uppercase tracking-[0.18em] text-white/60 sm:text-xs">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3">
                Collectible
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3">
                Playful
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3">
                Stage-led
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-6 right-4 w-[min(22rem,calc(100vw-2rem))] sm:bottom-8 sm:right-6 lg:bottom-10 lg:right-10 lg:w-[26rem]"
          style={{
            opacity: ctaOpacity,
            y: ctaY,
          }}
        >
          <div className={panelClassName}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">
              Explore
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href="#details"
                onClick={(event) => scrollToId(event, 'details')}
                className="group inline-flex items-center justify-between rounded-full border border-[#ff4fa3]/25 bg-[#ff4fa3] px-5 py-3 text-sm font-semibold text-[#fff7fb] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7fb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#23111f] sm:text-[15px]"
              >
                <span>Explore Details</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#gallery"
                onClick={(event) => scrollToId(event, 'gallery')}
                className="group inline-flex items-center justify-between rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-[#fff7fb] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7fb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#23111f] sm:text-[15px]"
              >
                <span>View Gallery</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            <p className="mt-4 text-xs leading-5 text-white/50 sm:text-[13px]">
              Smooth-scroll anchors expect sections with IDs{' '}
              <span className="font-medium text-white/70">details</span> and{' '}
              <span className="font-medium text-white/70">gallery</span> later on
              the page.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}