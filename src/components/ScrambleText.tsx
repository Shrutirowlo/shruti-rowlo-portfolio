import { memo, useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = '_>{}/+=-#[]*;:';

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: 'hover' | 'inView' | 'both';
  speedMs?: number;
  iterations?: number;
}

/**
 * Editorial monospace scramble-decode animation inspired by the reference site's
 * nav links and wireframe approach cards. Respects prefers-reduced-motion.
 */
export const ScrambleText = memo(function ScrambleText({
  text,
  className = '',
  trigger = 'hover',
  speedMs = 26,
  iterations = 0.55,
}: ScrambleTextProps) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const frameRef = useRef<number | null>(null);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasRunRef = useRef(false);

  const run = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScrambled(null);
      return;
    }
    if (frameRef.current !== null) {
      window.clearInterval(frameRef.current);
    }

    let step = 0;
    frameRef.current = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '\n' || char === '—' || char === '.' || char === ',') {
            return char;
          }
          if (idx < step) return text[idx];
          return GLYPHS[(idx * 7 + Math.floor(step * 3) + Math.floor(Math.random() * GLYPHS.length)) % GLYPHS.length];
        })
        .join('');

      setScrambled(next);
      step += iterations;
      if (step >= text.length) {
        if (frameRef.current !== null) {
          window.clearInterval(frameRef.current);
          frameRef.current = null;
        }
        setScrambled(null);
      }
    }, speedMs);
  }, [text, speedMs, iterations]);

  useEffect(() => {
    if (trigger === 'hover') return;
    const node = elRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasRunRef.current) {
          hasRunRef.current = true;
          run();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      if (frameRef.current !== null) {
        window.clearInterval(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [trigger, run]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        window.clearInterval(frameRef.current);
        frameRef.current = null;
      }
    };
  }, []);

  return (
    <span
      ref={elRef}
      className={className}
      onMouseEnter={trigger === 'hover' || trigger === 'both' ? run : undefined}
    >
      {scrambled ?? text}
    </span>
  );
});
