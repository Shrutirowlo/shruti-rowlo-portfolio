import { memo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealWordsProps {
  text: string;
  className?: string;
  indentFirstLine?: boolean;
  as?: 'p' | 'h2' | 'h3';
}

export const ScrollRevealWords = memo(function ScrollRevealWords({
  text,
  className = '',
  indentFirstLine = false,
  as: Tag = 'p',
}: ScrollRevealWordsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll('.reveal-word').forEach((w) => {
        (w as HTMLElement).style.opacity = '1';
      });
      return;
    }

    const wordEls = el.querySelectorAll('.reveal-word');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.045,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            end: 'bottom 52%',
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text]);

  return (
    <div ref={containerRef}>
      <Tag className={`${className} ${indentFirstLine ? 'editorial-indent' : ''}`}>
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="reveal-word">
            {word}
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    </div>
  );
});
