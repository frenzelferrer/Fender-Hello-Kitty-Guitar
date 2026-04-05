'use client';

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react';

type HeroCanvasProps = {
  targetRef: RefObject<HTMLElement | null>;
};

const TOTAL_FRAMES = 25;

const FRAME_SOURCES = Array.from(
  { length: TOTAL_FRAMES },
  (_, index) => `/images/aquanova/hero/${index + 1}.png`
);

function getClosestLoadedFrame(
  requestedIndex: number,
  frames: Array<HTMLImageElement | null>,
) {
  if (frames[requestedIndex]) return frames[requestedIndex];

  for (let offset = 1; offset < frames.length; offset += 1) {
    const before = requestedIndex - offset;
    const after = requestedIndex + offset;

    if (before >= 0 && frames[before]) return frames[before];
    if (after < frames.length && frames[after]) return frames[after];
  }

  return frames[0] ?? null;
}

export default function HeroCanvas({ targetRef }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameImagesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: TOTAL_FRAMES }, () => null),
  );
  const rafRef = useRef<number | null>(null);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [isSequenceWarm, setIsSequenceWarm] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const frameProgress = useTransform(
    scrollYProgress,
    [0, 1],
    [0, TOTAL_FRAMES - 1],
  );

  const introOverlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.14],
    [0.9, 0.45, 0],
  );

  const outroOverlayOpacity = useTransform(
    scrollYProgress,
    [0.82, 0.92, 1],
    [0, 0.3, 0.65],
  );

  const glowX = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const glowY = useTransform(scrollYProgress, [0, 1], [-10, 24]);

  const priorityFrames = useMemo(() => [0, 1, 2, 3, 4, 5], []);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const context = canvas.getContext('2d');
    if (!context) return null;

    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nextWidth = Math.round(cssWidth * dpr);
    const nextHeight = Math.round(cssHeight * dpr);

    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
      canvas.width = nextWidth;
      canvas.height = nextHeight;
    }

    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';

    return {
      context,
      cssWidth,
      cssHeight,
    };
  }, []);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvasState = syncCanvasSize();
      if (!canvasState) return;

      const { context, cssWidth, cssHeight } = canvasState;
      const frames = frameImagesRef.current;
      const safeFrameIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex));
      const image = getClosestLoadedFrame(safeFrameIndex, frames);

      if (!image) return;
      if (safeFrameIndex === lastDrawnFrameRef.current) return;

      lastDrawnFrameRef.current = safeFrameIndex;
      context.clearRect(0, 0, cssWidth, cssHeight);

      const containScale = Math.min(cssWidth / image.width, cssHeight / image.height);
      const editorialScale =
        cssWidth >= 1440 ? 0.78 : cssWidth >= 1024 ? 0.84 : cssWidth >= 768 ? 0.9 : 0.96;

      const renderWidth = image.width * containScale * editorialScale;
      const renderHeight = image.height * containScale * editorialScale;

      const x = (cssWidth - renderWidth) / 2;
      const y = (cssHeight - renderHeight) / 2;

      context.drawImage(image, x, y, renderWidth, renderHeight);
    },
    [syncCanvasSize],
  );

  useEffect(() => {
    let cancelled = false;
    let warmFrameCount = 0;

    const markLoaded = (index: number, image: HTMLImageElement) => {
      if (cancelled) return;
      frameImagesRef.current[index] = image;
      warmFrameCount += 1;

      if (index === 0) {
        setHasFirstFrame(true);
        drawFrame(0);
      }

      if (warmFrameCount >= priorityFrames.length) {
        setIsSequenceWarm(true);
      }
    };

    const loadFrame = (index: number) => {
      const image = new window.Image();
      image.decoding = 'async';
      image.loading = index === 0 ? 'eager' : 'lazy';
      image.src = FRAME_SOURCES[index];

      image.onload = () => markLoaded(index, image);
      image.onerror = () => {
        if (index === 0 && !cancelled) {
          setHasFirstFrame(true);
        }
      };
    };

    priorityFrames.forEach(loadFrame);

    const remainingFrames = FRAME_SOURCES.map((_, index) => index).filter(
      (index) => !priorityFrames.includes(index),
    );

    const preloadRest = window.setTimeout(() => {
      remainingFrames.forEach(loadFrame);
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(preloadRest);
    };
  }, [drawFrame, priorityFrames]);

  useEffect(() => {
    const handleResize = () => {
      lastDrawnFrameRef.current = -1;
      drawFrame(Math.round(currentFrameRef.current));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [drawFrame]);

  useEffect(() => {
    if (!hasFirstFrame) return;
    drawFrame(0);
  }, [drawFrame, hasFirstFrame]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useMotionValueEvent(frameProgress, 'change', (latest) => {
    targetFrameRef.current = latest;

    if (reduceMotion) {
      currentFrameRef.current = latest;
      drawFrame(Math.round(latest));
      return;
    }

    if (rafRef.current) return;

    const animate = () => {
      const current = currentFrameRef.current;
      const target = targetFrameRef.current;
      const delta = target - current;

      currentFrameRef.current = Math.abs(delta) < 0.02 ? target : current + delta * 0.12;
      drawFrame(Math.round(currentFrameRef.current));

      if (Math.abs(target - currentFrameRef.current) < 0.02) {
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(animate);
    };

    rafRef.current = window.requestAnimationFrame(animate);
  });

  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="sticky top-0 h-screen overflow-hidden">
        {!hasFirstFrame && (
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src={FRAME_SOURCES[0]}
              alt=""
              aria-hidden="true"
              className="h-auto w-[92vw] max-w-[1200px] object-contain opacity-90 sm:w-[82vw] lg:w-[74vw]"
            />
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="hero-canvas absolute inset-0 h-full w-full"
          role="img"
          aria-label="Animated hero sequence showing a pink Hello Kitty electric guitar from multiple angles as the page scrolls."
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,rgba(4,2,6,0.18)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-[24vh] bg-[linear-gradient(180deg,rgba(5,3,7,0.6),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-[26vh] bg-[linear-gradient(0deg,rgba(5,3,7,0.78),transparent)]" />

        <motion.div
          aria-hidden="true"
          className="hero-glow absolute left-1/2 top-1/2 h-[48vmax] w-[48vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,79,163,0.18),rgba(245,154,194,0.08)_32%,transparent_68%)] blur-3xl"
          style={{
            x: reduceMotion ? 0 : glowX,
            y: reduceMotion ? 0 : glowY,
            opacity: reduceMotion ? 0.2 : 1,
          }}
        />

        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(125deg,rgba(0,0,0,0.42),rgba(0,0,0,0.08)_34%,transparent_55%)]"
          style={{ opacity: reduceMotion ? 0.22 : introOverlayOpacity }}
        />

        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.55),rgba(0,0,0,0.08)_28%,transparent_60%)]"
          style={{ opacity: reduceMotion ? 0.25 : outroOverlayOpacity }}
        />

        {!isSequenceWarm && (
          <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium tracking-[0.22em] text-white/65 backdrop-blur-md">
            LOADING SEQUENCE
          </div>
        )}
      </div>
    </div>
  );
}