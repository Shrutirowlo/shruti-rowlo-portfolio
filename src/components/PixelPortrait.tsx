import { memo, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/portfolio';

// Static 8x6 mosaic grid hoisted out of render to avoid repeated allocations
const MOSAIC_BLOCKS = Array.from({ length: 48 }, (_, idx) => {
  const shade = 155 + ((idx * 37) % 85);
  const delay = ((idx % 8) * 30 + Math.floor(idx / 8) * 45) % 340;
  return { idx, shade, delay };
});

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Echoes the reference site's pixelated-reveal grayscale portrait frame in About.
 * NEVER fabricates a photo: shows a crisp, replaceable architectural placeholder
 * until `SITE_CONFIG.media.portraitSrc` points to Shruti's own photograph.
 */
export const PixelPortrait = memo(function PixelPortrait() {
  const [revealed, setRevealed] = useState(prefersReducedMotion);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const node = frameRef.current;
    if (!node || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
          timerRef.current = window.setTimeout(() => setRevealed(true), 220);
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, []);

  const hasPhoto = Boolean(SITE_CONFIG.media.portraitSrc);

  return (
    <div
      ref={frameRef}
      className={`pixel-portrait ${revealed ? 'pixel-portrait--revealed' : ''}`}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => {
        if (!prefersReducedMotion()) {
          if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
          setRevealed(false);
          timerRef.current = window.setTimeout(() => setRevealed(true), 420);
        }
      }}
    >
      {hasPhoto ? (
        <img
          src={SITE_CONFIG.media.portraitSrc}
          alt={SITE_CONFIG.media.portraitAlt}
          className="pixel-portrait__img"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="pixel-portrait__placeholder"
          role="img"
          aria-label="Replaceable portrait placeholder for Shruti Rowlo"
        >
          <div className="pixel-portrait__mono">
            <span className="pixel-portrait__mark">SR</span>
            <span className="pixel-portrait__caption">PORTRAIT SLOT</span>
            <span className="pixel-portrait__path">
              {SITE_CONFIG.media.portraitSlotHint}
            </span>
          </div>
        </div>
      )}

      <div className="pixel-portrait__mosaic" aria-hidden="true">
        {MOSAIC_BLOCKS.map((b) => (
          <span
            key={b.idx}
            className="pixel-portrait__cell"
            style={{
              backgroundColor: `rgb(${b.shade}, ${b.shade}, ${b.shade})`,
              transitionDelay: `${b.delay}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
});
