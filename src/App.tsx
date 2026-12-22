import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, type ProjectItem } from './data/portfolio';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { LiveClock } from './components/LiveClock';
import { CrtHeroScreen } from './components/CrtHeroScreen';
import { ScrollRevealWords } from './components/ScrollRevealWords';
import { IntroSection } from './components/IntroSection';
import { DraftingRuler, TechnicalEmblem } from './components/DraftingAssets';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { ApproachSection } from './components/ApproachSection';
import { PixelPortrait } from './components/PixelPortrait';
import { ContactForm } from './components/ContactForm';
import { FooterAchievements } from './components/FooterAchievements';

const CaseStudyDrawer = lazy(() =>
  import('./components/CaseStudyDrawer').then((m) => ({ default: m.CaseStudyDrawer }))
);

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [workView, setWorkView] = useState<'column' | 'list'>('column');
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [expandedSkill, setExpandedSkill] = useState<string>('001');
  const [onDarkSection, setOnDarkSection] = useState(false);

  const expertiseRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const handlePreloadDone = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedProject(null);
  }, []);

  // Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisRef.current = null;
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Pause Lenis while the project detail drawer is open so scrolling stays isolated
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  // Hero entrance choreography once preloader clears
  useEffect(() => {
    if (!loaded) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [loaded]);

  // Subtle scroll-reveal for Expertise copy and accordion rows
  useEffect(() => {
    const el = expertiseRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.expertise-copy > *', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.expertise-copy',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.dark-index__row', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.dark-index',
          start: 'top 86%',
          once: true,
        },
      });
    }, expertiseRef);

    return () => ctx.revert();
  }, []);

  // Invert header ink when scrolling over dark Expertise or Footer CRT bands (rAF-throttled)
  useEffect(() => {
    const targets = [expertiseRef.current, footerRef.current].filter(Boolean) as HTMLElement[];
    if (!targets.length) return;

    let rafId = 0;
    const checkHeaderZone = () => {
      rafId = 0;
      const probeY = 48;
      let dark = false;
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          dark = true;
          break;
        }
      }
      setOnDarkSection((prev) => (prev === dark ? prev : dark));
    };

    const scheduleCheck = () => {
      if (!rafId) rafId = window.requestAnimationFrame(checkHeaderZone);
    };

    checkHeaderZone();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  const hasPublicEmail = Boolean(SITE_CONFIG.contact.publishEmail && SITE_CONFIG.contact.email);

  return (
    <div className="portfolio-root">
      {!loaded && <Preloader onComplete={handlePreloadDone} />}

      <Header onDarkSection={onDarkSection} />

      <main>
        {/* ================= 01. HERO ================= */}
        <section id="hero" ref={heroRef} className="section-hero paper-light" aria-labelledby="hero-heading">
          <div className="container hero-layout">
            <div className="hero-heading-wrap hero-anim">
              <h1 id="hero-heading" className="hero-display">
                <span className="hero-display__line">{SITE_CONFIG.identity.firstName}</span>
                <span className="hero-display__line hero-display__line--second">
                  <span>{SITE_CONFIG.identity.lastNamePrefix}</span>
                  <span className="font-script hero-display__script">
                    {SITE_CONFIG.identity.lastNameScript}
                  </span>
                </span>
              </h1>
            </div>

            <div className="hero-centerpiece hero-anim">
              <div className="hero-spacer" aria-hidden="true" />

              <div className="crt-hero">
                <img
                  src={SITE_CONFIG.media.heroCrtImage}
                  alt="Vintage CRT television displaying Shruti Rowlo's featured project preview"
                  width={960}
                  height={640}
                  fetchPriority="high"
                  decoding="async"
                  className="crt-hero__frame"
                />
                <CrtHeroScreen
                  projects={SITE_CONFIG.projects}
                  onOpenProject={setSelectedProject}
                />
              </div>

              <div className="hero-aside">
                <p className="hero-role">{SITE_CONFIG.identity.roleLine}</p>
                <div className="hero-quick-links">
                  <a href="#work" className="hero-mini-link">WORK ↓</a>
                  <a
                    href={SITE_CONFIG.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-mini-link"
                  >
                    GITHUB ↗
                  </a>
                  <a
                    href={SITE_CONFIG.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-mini-link"
                  >
                    LINKEDIN ↗
                  </a>
                  {SITE_CONFIG.contact.resumeUrl && (
                    <a
                      href={SITE_CONFIG.contact.resumeUrl}
                      download={SITE_CONFIG.contact.resumeFilename}
                      className="hero-mini-link"
                    >
                      DOWNLOAD RESUME ↓
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="hero-bottom hero-anim">
              <LiveClock />
              <span className="hero-scroll-hint">SCROLL TO EXPLORE ↓</span>
            </div>
          </div>
        </section>

        {/* ================= 02. INTRO EDITORIAL ================= */}
        <IntroSection />

        {/* ================= 03. JOURNEY (EDUCATION & MILESTONES) ================= */}
        <section id="journey" className="section-journey paper-light" aria-labelledby="journey-heading">
          <div className="container">
            <h2 id="journey-heading" className="section-display journey-heading">
              <span>JO</span>
              <span className="font-script section-display__script">UR</span>
              <span>N</span>
              <span className="font-script section-display__script">EY</span>
            </h2>

            <div className="hairline-table" role="list" aria-label="Education and verified milestones">
              {SITE_CONFIG.timeline.map((item) => (
                <div key={`${item.period}-${item.role}`} className="hairline-row" role="listitem">
                  <span className="hairline-row__period">{item.period}</span>
                  <span className="hairline-row__role">{item.role}</span>
                  <span className="hairline-row__org">{item.organization}</span>
                </div>
              ))}
            </div>

            <p className="journey-caption">{SITE_CONFIG.journeyCaption}</p>
          </div>
        </section>

        {/* ================= 04. SELECTED WORKS ================= */}
        <SelectedWorksSection
          workView={workView}
          setWorkView={setWorkView}
          activeWorkIdx={activeWorkIdx}
          setActiveWorkIdx={setActiveWorkIdx}
          onSelectProject={setSelectedProject}
          hasPublicEmail={hasPublicEmail}
        />

        {/* ================= 05. APPROACH (STICKY + WIREFRAME CARDS) ================= */}
        <ApproachSection />

        {/* ================= 06. DARK INVERTED EXPERTISE BAND ================= */}
        <section id="expertise" ref={expertiseRef} className="section-expertise paper-dark" aria-labelledby="expertise-heading">
          <div className="container">
            <div className="expertise-emblem-wrap">
              <TechnicalEmblem className="expertise-emblem" />
            </div>

            <div className="expertise-ruler-wrap">
              <DraftingRuler className="expertise-ruler" />
            </div>

            <h2 id="expertise-heading" className="section-display section-display--light expertise-heading">
              <span>EXP</span>
              <span className="font-script section-display__script">ER</span>
              <span>TISE</span>
            </h2>

            <div className="expertise-copy">
              <p className="expertise-statement">{SITE_CONFIG.expertise.headline}</p>
              <p className="expertise-substatement">{SITE_CONFIG.expertise.subheadline}</p>
            </div>

            <div className="dark-index" role="list" aria-label="Technical expertise categories">
              {SITE_CONFIG.expertise.groups.map((group) => {
                const isOpen = expandedSkill === group.index;
                return (
                  <div
                    key={group.index}
                    className={`dark-index__row ${isOpen ? 'dark-index__row--open' : ''}`}
                    role="listitem"
                  >
                    <button
                      type="button"
                      className="dark-index__trigger"
                      onClick={() => setExpandedSkill(isOpen ? '' : group.index)}
                      aria-expanded={isOpen}
                      aria-controls={`expertise-panel-${group.index}`}
                    >
                      <span className="dark-index__num">{group.index}</span>
                      <span className="dark-index__cat">{group.category}</span>
                      <span className="dark-index__summary">{group.summary}</span>
                      <span className="dark-index__sign" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <div
                      id={`expertise-panel-${group.index}`}
                      className={`dark-index__panel ${isOpen ? 'dark-index__panel--open' : ''}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="dark-index__panel-inner">
                        <p className="dark-index__summary--mobile">{group.summary}</p>
                        <div className="dark-index__tags">
                          {group.items.map((skill) => (
                            <span key={skill} className="dark-skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 07. ABOUT ================= */}
        <section id="about" className="section-about paper-light" aria-labelledby="about-heading">
          <div className="container">
            <h2 id="about-heading" className="section-display about-heading">
              <span>A</span>
              <span className="font-script section-display__script">B</span>
              <span className="font-script section-display__script">OU</span>
              <span>T</span>
            </h2>

            <div className="about-portrait-row">
              <div className="about-greeting">
                <span className="about-greeting__tag">{SITE_CONFIG.about.greetingTag}</span>
                <p className="about-greeting__name">{SITE_CONFIG.about.greetingName}</p>
              </div>
              <PixelPortrait />
            </div>

            <div className="about-statement-wrap">
              <ScrollRevealWords
                text={SITE_CONFIG.about.greetingBio}
                className="about-manifesto"
              />
            </div>

            <div className="about-philosophy">
              <span className="about-philosophy__tag">{SITE_CONFIG.about.classroomTag}</span>
              <ScrollRevealWords
                text={SITE_CONFIG.about.classroomStatement}
                className="about-philosophy__text"
              />
            </div>

            <div className="about-closing">
              <span className="about-philosophy__tag">{SITE_CONFIG.about.moreTag}</span>
              <ScrollRevealWords
                text={SITE_CONFIG.about.moreStatement}
                className="about-closing__text"
              />
            </div>
          </div>
        </section>

        {/* ================= 08. CONTACT ================= */}
        <section id="contact" className="section-contact paper-light" aria-labelledby="contact-heading">
          <div className="container contact-container">
            <span className="contact-eyebrow">[LET&apos;S TALK]</span>

            <h2 id="contact-heading" className="contact-headline">
              <span className="contact-headline__line">
                <span>G</span>
                <span className="font-script contact-headline__script">OO</span>
                <span>D SYSTEMS</span>
              </span>
              <span className="contact-headline__line">
                <span>START WITH</span>
              </span>
              <span className="contact-headline__line">
                <span>GOOD COLLA</span>
                <span className="font-script contact-headline__script">BO</span>
                <span>RATI</span>
                <span className="font-script contact-headline__script">ON</span>
              </span>
            </h2>

            <ContactForm />

            <div className="contact-bottom-link">
              <a
                href={hasPublicEmail ? `mailto:${SITE_CONFIG.contact.email}` : SITE_CONFIG.contact.linkedin}
                target={hasPublicEmail ? undefined : '_blank'}
                rel={hasPublicEmail ? undefined : 'noreferrer'}
                className="start-convo-link"
              >
                <span>START CONVERSATION</span>
                <ArrowUpRight size={24} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ================= 09. VINTAGE CRT TV FOOTER ================= */}
      <footer ref={footerRef} className="site-footer paper-light" aria-label="Achievements and social links">
        <div className="crt-footer">
          <img
            src={SITE_CONFIG.media.footerCrtImage}
            alt=""
            aria-hidden="true"
            width={1344}
            height={756}
            loading="lazy"
            decoding="async"
            className="crt-footer__frame"
          />

          <FooterAchievements hasPublicEmail={hasPublicEmail} />
        </div>
      </footer>

      {selectedProject && (
        <Suspense fallback={null}>
          <CaseStudyDrawer
            project={selectedProject}
            onClose={handleCloseDrawer}
            onSelect={setSelectedProject}
            allProjects={SITE_CONFIG.projects}
          />
        </Suspense>
      )}
    </div>
  );
}
