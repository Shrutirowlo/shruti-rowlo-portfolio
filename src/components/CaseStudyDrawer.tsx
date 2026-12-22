import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectPlate } from './ProjectPlate';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelect: (project: ProjectItem) => void;
  allProjects: readonly ProjectItem[];
}

export function CaseStudyDrawer({
  project,
  onClose,
  onSelect,
  allProjects,
}: CaseStudyDrawerProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isOpen = Boolean(project);

  // Lock background page scroll cleanly (single scrollbar only) and restore scroll position on close
  useEffect(() => {
    if (!isOpen) return;
    const savedScrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    };
  }, [isOpen, onClose]);

  // Reset scroll to top and focus drawer scroll container when opening or switching projects
  useEffect(() => {
    if (!project) return;
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = 0;
    el.focus({ preventScroll: true });
  }, [project]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <article className="drawer-panel paper-light" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar">
          <div className="drawer-topbar__meta">
            <span>PROJECT // {project.index}</span>
            <span>{project.category.toUpperCase()}</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <span>CLOSE</span>
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="drawer-scroll"
          tabIndex={-1}
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
        >
          <header className="drawer-hero">
            {(project.badge || project.deploymentNote) && (
              <span className="drawer-badge">
                [{(project.badge ?? project.deploymentNote)?.toUpperCase()}]
              </span>
            )}
            <h2 id="case-study-title" className="drawer-title">
              {project.title}
            </h2>
            <p className="drawer-statement">{project.statement}</p>
            <p className="drawer-intro">{project.shortIntro}</p>

            {project.verificationNote && (
              <p className="drawer-note">{project.verificationNote}</p>
            )}
          </header>

          {project.contentPending ? (
            <section className="drawer-pending" aria-label="Case study pending">
              <ProjectPlate project={project} />
              <p className="drawer-pending__copy">
                Detailed write-up, verified features, architecture notes, and real screenshots for{' '}
                {project.title} will be added here once finalized.
              </p>
            </section>
          ) : (
            <>
              <div className="drawer-cover">
                <ProjectPlate project={project} />
              </div>

              <section className="drawer-grid">
                <div className="drawer-block">
                  <h3>01 — THE PROBLEM</h3>
                  <p>{project.problem}</p>
                </div>
                <div className="drawer-block">
                  <h3>02 — THE SOLUTION</h3>
                  <p>{project.solution}</p>
                </div>
                <div className="drawer-block drawer-block--wide">
                  <h3>03 — UNDER THE HOOD</h3>
                  <p>{project.architecture}</p>
                </div>
              </section>

              <section className="drawer-details">
                <div className="drawer-features">
                  <h3>04 — KEY FEATURES</h3>
                  <ul>
                    {project.features.map((feat, i) => (
                      <li key={feat}>
                        <span className="drawer-feat-idx">{String(i + 1).padStart(2, '0')}</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="drawer-stack">
                  <h3>TECHNOLOGY STACK</h3>
                  <div className="drawer-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="mono-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {project.challenges.length > 0 && (
                <section className="drawer-section">
                  <h3>05 — TECHNICAL CHALLENGES</h3>
                  <ul className="drawer-list">
                    {project.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="drawer-section">
                <h3>06 — MY CONTRIBUTION</h3>
                <p className="drawer-body-copy">{project.contribution}</p>
              </section>

              <section className="drawer-section">
                <h3>07 — PROJECT GALLERY</h3>
                {project.gallery && project.gallery.length > 0 && (
                  <div className="drawer-gallery">
                    {project.gallery.map((shot) => (
                      <figure key={shot.src} className="drawer-gallery__item">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption>{shot.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {project.plannedScreenshots && project.plannedScreenshots.length > 0 && (
                  <div className="drawer-slot-note">
                    <span>ADDITIONAL SCREENSHOTS PENDING</span>
                    <p>{project.plannedScreenshots.join(' · ')}</p>
                  </div>
                )}
              </section>

              <section className="drawer-section">
                <h3>08 — LINKS</h3>
                <div className="drawer-actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-solid"
                    >
                      <span>LIVE DEMO</span>
                      <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline"
                    >
                      <GitBranch size={14} strokeWidth={1.6} aria-hidden="true" />
                      <span>GITHUB REPOSITORY</span>
                    </a>
                  )}
                  {!project.liveUrl && project.deploymentNote && (
                    <span className="drawer-norepo">[{project.deploymentNote.toUpperCase()}]</span>
                  )}
                </div>
                {project.githubNote && (
                  <p className="drawer-link-note">{project.githubNote}</p>
                )}
              </section>
            </>
          )}

          <nav className="drawer-pagination" aria-label="Case study pagination">
            <button
              type="button"
              className="drawer-page-btn"
              onClick={() => onSelect(prevProject)}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>
                {prevProject.index} — {prevProject.title}
              </span>
            </button>
            <button
              type="button"
              className="drawer-page-btn drawer-page-btn--next"
              onClick={() => onSelect(nextProject)}
            >
              <span>
                {nextProject.index} — {nextProject.title}
              </span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </article>
    </div>
  );
}
