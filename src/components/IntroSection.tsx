import { Fragment, memo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export const IntroSection = memo(function IntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { eyebrow, headlineFirst, headlineSecond, description, disciplines } = SITE_CONFIG.intro;
  const firstLineWords = headlineFirst.split(' ');
  const secondLineWords = headlineSecond.split(' ');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const eyebrowEl = el.querySelector('.intro-eyebrow');
      const firstLineWordEls = el.querySelectorAll('.intro-headline__line--first .intro-reveal-word');
      const secondLineWordEls = el.querySelectorAll('.intro-headline__line--second .intro-reveal-word');
      const ruleEl = el.querySelector('.intro-rule');
      const descEl = el.querySelector('.intro-description');
      const disciplinesEl = el.querySelector('.intro-disciplines');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          end: 'bottom 58%',
          scrub: 0.55,
        },
      });

      tl.fromTo(
        eyebrowEl,
        { opacity: 0.22, y: 8 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power1.out' },
        0
      )
        .fromTo(
          firstLineWordEls,
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.09, duration: 0.28, ease: 'none' },
          0.06
        )
        .fromTo(
          secondLineWordEls,
          { opacity: 0.14, y: 10 },
          { opacity: 1, y: 0, stagger: 0.11, duration: 0.34, ease: 'power1.out' },
          0.26
        )
        .fromTo(
          ruleEl,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.32, ease: 'power2.out' },
          0.46
        )
        .fromTo(
          descEl,
          { opacity: 0.16, y: 12 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power1.out' },
          0.54
        )
        .fromTo(
          disciplinesEl,
          { opacity: 0.2, y: 8 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power1.out' },
          0.7
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-intro paper-light"
      aria-labelledby="intro-headline"
    >
      <div className="container intro-layout">
        <p className="intro-eyebrow">{eyebrow}</p>

        <h2 id="intro-headline" className="intro-headline">
          <span className="intro-headline__line intro-headline__line--first">
            {firstLineWords.map((word, idx) => (
              <Fragment key={`first-${word}-${idx}`}>
                <span className="intro-reveal-word">{word}</span>
                {idx < firstLineWords.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </span>
          <span className="intro-headline__line intro-headline__line--second">
            {secondLineWords.map((word, idx) => (
              <Fragment key={`second-${word}-${idx}`}>
                <span className="intro-reveal-word">{word}</span>
                {idx < secondLineWords.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </span>
        </h2>

        <div className="intro-footer">
          <div className="intro-rule" aria-hidden="true" />
          <p className="intro-description">{description}</p>
          <div className="intro-disciplines">
            <span className="intro-tag__square" aria-hidden="true" />
            <span>{disciplines}</span>
          </div>
        </div>
      </div>
    </section>
  );
});
