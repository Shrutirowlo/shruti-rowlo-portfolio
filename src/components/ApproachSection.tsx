import { Fragment, memo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../data/portfolio';
import { ScrambleText } from './ScrambleText';

gsap.registerPlugin(ScrollTrigger);

export const ApproachSection = memo(function ApproachSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const manifestoEl = manifestoRef.current;
    if (!sectionEl || !manifestoEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const words = manifestoEl.querySelectorAll('.approach-manifesto__word');
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 62%',
            end: 'center 42%',
            scrub: 0.55,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="section-approach paper-light"
      aria-labelledby="approach-heading"
    >
      <div className="container approach-layout">
        <div className="approach-sticky-left">
          <h2 id="approach-heading" className="section-display approach-heading">
            <span>APPR</span>
            <span className="font-script section-display__script">O</span>
            <span>A</span>
            <span className="font-script section-display__script">C</span>
            <span>H</span>
          </h2>
          <p className="approach-eyebrow">{SITE_CONFIG.approach.eyebrow}</p>
        </div>

        <div className="approach-cards">
          {SITE_CONFIG.approach.cards.map((card) => (
            <article key={card.index} className="wire-card">
              <div className="wire-card__bar" aria-hidden="true">
                {Array.from({ length: card.dots }).map((_, d) => (
                  <span key={d} className="wire-card__dot" />
                ))}
              </div>
              <div className="wire-card__body">
                <span className="wire-card__idx">{card.index}</span>
                <h3 className="wire-card__title">
                  <ScrambleText text={card.title} trigger="both" speedMs={22} />
                </h3>
                <p className="wire-card__text">
                  <ScrambleText text={card.body} trigger="inView" speedMs={14} iterations={1.4} />
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="approach-sticky-right">
          <p ref={manifestoRef} className="approach-manifesto">
            {SITE_CONFIG.approach.manifestoStanzas.map((stanza, stanzaIdx) => (
              <span key={`stanza-${stanzaIdx}`} className="approach-manifesto__stanza">
                {stanza.map((line, lineIdx) => (
                  <span key={`line-${stanzaIdx}-${lineIdx}`} className="approach-manifesto__line">
                    {line.split(' ').map((word, wordIdx, arr) => (
                      <Fragment key={`w-${stanzaIdx}-${lineIdx}-${wordIdx}`}>
                        <span className="approach-manifesto__word">{word}</span>
                        {wordIdx < arr.length - 1 ? ' ' : ''}
                      </Fragment>
                    ))}
                  </span>
                ))}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
});
