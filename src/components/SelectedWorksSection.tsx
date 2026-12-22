import { memo, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, type ProjectItem } from '../data/portfolio';
import { CrosshairGrid } from './DraftingAssets';
import { ProjectPlate } from './ProjectPlate';

interface SelectedWorksSectionProps {
  workView: 'column' | 'list';
  setWorkView: (view: 'column' | 'list') => void;
  activeWorkIdx: number;
  setActiveWorkIdx: (idx: number) => void;
  onSelectProject: (project: ProjectItem) => void;
  hasPublicEmail: boolean;
}

export const SelectedWorksSection = memo(function SelectedWorksSection({
  workView,
  setWorkView,
  activeWorkIdx,
  setActiveWorkIdx,
  onSelectProject,
  hasPublicEmail,
}: SelectedWorksSectionProps) {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  // Track which stacked project card is currently in view when scrolling in COLUMN mode
  useEffect(() => {
    if (workView !== 'column') return;
    const nodes = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const raw = entry.target.getAttribute('data-project-idx');
            const parsed = raw !== null ? Number(raw) : -1;
            if (parsed >= 0) {
              bestRatio = entry.intersectionRatio;
              bestIdx = parsed;
            }
          }
        }
        if (bestIdx >= 0) {
          setActiveWorkIdx(bestIdx);
        }
      },
      { threshold: [0.35, 0.55, 0.75], rootMargin: '-12% 0px -22% 0px' }
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [workView, setActiveWorkIdx]);

  const activeProject = SITE_CONFIG.projects[activeWorkIdx] ?? SITE_CONFIG.projects[0];

  const handleIndexClick = (idx: number) => {
    setActiveWorkIdx(idx);
    const target = cardRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="work" className="section-work paper-light" aria-labelledby="work-heading">
      <div className="container">
        <div className="work-top-row">
          <div className="work-marker">
            <CrosshairGrid className="work-marker__grid" />
            <p className="work-marker__caption">
              SELECTED SYSTEMS,
              <br />
              AI PRODUCTS, AND
              <br />
              ENGINEERING BUILDS=
            </p>
          </div>

          <h2 id="work-heading" className="section-display work-heading">
            <span className="work-heading__line">
              <span className="font-script work-heading__script-first">SE</span>
              <span>LECTED</span>
            </span>
            <span className="work-heading__line work-heading__line--indent">
              <span>W</span>
              <span className="font-script section-display__script">O</span>
              <span>RKS</span>
            </span>
          </h2>
        </div>

        <div className="work-controls">
          <button
            type="button"
            className={`work-toggle ${workView === 'column' ? 'work-toggle--active' : ''}`}
            onClick={() => setWorkView('column')}
            aria-pressed={workView === 'column'}
          >
            [COLUMN]
          </button>
          <button
            type="button"
            className={`work-toggle ${workView === 'list' ? 'work-toggle--active' : ''}`}
            onClick={() => setWorkView('list')}
            aria-pressed={workView === 'list'}
          >
            [LIST]
          </button>
        </div>

        {workView === 'column' ? (
          <div className="work-editorial">
            <aside className="work-rail" aria-label="Project sequence index">
              <div className="work-index" role="tablist" aria-label="Selected projects">
                {SITE_CONFIG.projects.map((project, idx) => {
                  const isActive = idx === activeWorkIdx;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`project-card-${project.id}`}
                      className={`work-index__row ${isActive ? 'work-index__row--active' : ''}`}
                      onMouseEnter={() => setActiveWorkIdx(idx)}
                      onFocus={() => setActiveWorkIdx(idx)}
                      onClick={() => handleIndexClick(idx)}
                    >
                      <span className="work-index__num">{project.index}</span>
                      <span className="work-index__title">{project.title.toUpperCase()}</span>
                      <ArrowUpRight size={14} className="work-index__arrow" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div className="work-active-meta">
                <span className="work-active-meta__cat">{activeProject.category}</span>
                <p>{activeProject.shortIntro}</p>
                {activeProject.contentPending ? (
                  <span className="work-active-meta__status">[ CONTENT PENDING ]</span>
                ) : (
                  <button
                    type="button"
                    className="work-open-link"
                    onClick={() => onSelectProject(activeProject)}
                  >
                    <span>EXPLORE PROJECT</span>
                    <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                )}
              </div>
            </aside>

            <div className="work-cards">
              {SITE_CONFIG.projects.map((project, idx) => (
                <article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  data-project-idx={idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`work-card ${project.contentPending ? 'work-card--pending' : ''}`}
                >
                  <div className="work-card__top">
                    <span className="work-card__index">{project.index}</span>
                    <span className="work-card__category">{project.category}</span>
                    {project.deploymentNote && !project.contentPending && (
                      <span className="work-card__status">{project.deploymentNote}</span>
                    )}
                    {project.contentPending && (
                      <span className="work-card__status">[ CONTENT PENDING ]</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="work-preview-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    <ProjectPlate project={project} />
                    <span className="sr-only">Explore {project.title} project details</span>
                  </button>

                  <div className="work-card__body">
                    <h3 className="work-card__title">{project.title.toUpperCase()}</h3>
                    <p className="work-card__statement">{project.statement}</p>
                    <p className="work-card__desc">{project.shortIntro}</p>

                    <div className="work-card__tags" aria-label={`${project.title} technologies`}>
                      {project.cardStack.map((tech) => (
                        <span key={tech} className="work-card__tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="work-card__actions">
                      <button
                        type="button"
                        className="work-open-link"
                        onClick={() => onSelectProject(project)}
                      >
                        <span>
                          {project.contentPending ? 'VIEW PLACEHOLDER' : 'EXPLORE PROJECT'}
                        </span>
                        <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="work-ext-link"
                        >
                          LIVE DEMO ↗
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="work-ext-link"
                        >
                          GITHUB ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="work-list">
            {SITE_CONFIG.projects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="work-list__row"
                onClick={() => onSelectProject(project)}
              >
                <span className="work-list__idx">{project.index}</span>
                <span className="work-list__title">{project.title.toUpperCase()}</span>
                <span className="work-list__cat">{project.category}</span>
                <span className="work-list__stack">
                  {project.cardStack.slice(0, 3).join(' / ')}
                </span>
                <span className="work-list__year">
                  {project.contentPending ? 'PENDING' : (project.badge ?? project.year)}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="work-cta-strip">
          <p className="work-cta-strip__label">
            OPEN TO AI ENGINEERING, BACKEND, AND PRODUCT COLLABORATIONS
          </p>
          <a
            href="#contact"
            className="work-cta-strip__link"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>{hasPublicEmail ? SITE_CONFIG.contact.email : 'START A CONVERSATION'}</span>
            <ArrowUpRight size={24} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
});
