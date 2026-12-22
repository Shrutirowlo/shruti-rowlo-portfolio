import { memo, useEffect, useRef, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader = memo(function Preloader({ onComplete }: PreloaderProps) {
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    let exitTimer: number | undefined;
    let doneTimer: number | undefined;
    let rafId = 0;
    const durationMs = 520;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Fast-start ease matching the original stepped feel
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      if (counterRef.current) {
        counterRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        exitTimer = window.setTimeout(() => setExiting(true), 100);
        doneTimer = window.setTimeout(() => onComplete(), 520);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`preloader ${exiting ? 'preloader--exit' : ''}`}
      aria-hidden={exiting}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="preloader__scanlines" />
      <span ref={counterRef} className="preloader__counter">
        00%
      </span>
    </div>
  );
});
