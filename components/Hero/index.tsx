'use client';

import { useRef } from 'react';
import { Outfit } from 'next/font/google';

import Navbar from '../Navbar';
import HeroCanvas from './HeroCanvas';
import HeroTextOverlays from './HeroTextOverlays';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-outfit',
});

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`${outfit.className} hero-gradient-bg relative isolate h-[500vh] overflow-clip text-[#fff7fb]`}
      style={{
        backgroundImage:
          'linear-gradient(135deg, #120b14 0%, #2a1024 45%, #3d1732 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[90vh] bg-[radial-gradient(circle_at_top,rgba(255,79,163,0.16),transparent_55%)]" />
        <div className="absolute inset-y-0 left-0 w-[24vw] bg-[linear-gradient(90deg,rgba(6,4,8,0.5),transparent)]" />
        <div className="absolute inset-y-0 right-0 w-[24vw] bg-[linear-gradient(270deg,rgba(6,4,8,0.5),transparent)]" />
      </div>

      <Navbar />
      <HeroCanvas targetRef={sectionRef} />
      <HeroTextOverlays targetRef={sectionRef} />
    </section>
  );
}