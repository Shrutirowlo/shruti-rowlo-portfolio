import { memo, useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface CrtHeroScreenProps {
  projects: readonly ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

/**
 * Interactive broadcast screen composited cleanly inside the vintage hero CRT bezel.
 * Cycles smoothly through Shruti's flagship projects; clicking opens the case study.
 */
export const CrtHeroScreen = memo(function CrtHeroScreen({
  projects,
  onOpenProject,
}: CrtHeroScreenProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % Math.min(projects.length, 4));
    }, 3600);
    return () => window.clearInterval(id);
  }, [projects.length]);

  const active = projects[activeIdx] ?? projects[0];

  return (
    <button
      type="button"
      className="crt-hero__screen-btn"
      onClick={() => onOpenProject(active)}
      title={`Open case study: ${active.title}`}
    >
      <div className="crt-hero__screen-inner">
        {active.hasRealScreenshot && active.coverImage ? (
          <img
            src={active.coverImage}
            alt={active.title}
            width={960}
            height={720}
            decoding="async"
            className="crt-hero__screen-img"
          />
        ) : (
          <div className="crt-hero__screen-card">
            <span className="crt-hero__ch">CH {active.index}</span>
            <strong className="crt-hero__proj-title">{active.title}</strong>
            <span className="crt-hero__proj-sub">{active.category}</span>
          </div>
        )}

        <div className="crt-hero__hud">
          <span className="crt-hero__hud-ch">CH {active.index}</span>
          <span className="crt-hero__hud-title">{active.title.toUpperCase()}</span>
        </div>
        <div className="crt-scanlines" aria-hidden="true" />
      </div>
    </button>
  );
});
