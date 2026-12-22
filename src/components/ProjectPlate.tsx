import { memo } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectPlateProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Displays a project's real optimized WebP screenshot when supplied, or a
 * restrained monochrome pending placeholder matching the portfolio's editorial
 * drafting aesthetic — never fakes UI dashboards or results.
 */
export const ProjectPlate = memo(function ProjectPlate({
  project,
  compact = false,
}: ProjectPlateProps) {
  if (project.hasRealScreenshot && project.coverImage) {
    return (
      <div
        className={`project-plate project-plate--photo ${compact ? 'project-plate--compact' : ''}`}
      >
        <img
          src={project.coverImage}
          alt={`${project.title} application preview`}
          width={project.coverWidth ?? 960}
          height={project.coverHeight ?? 720}
          loading={project.index === '01' ? 'eager' : 'lazy'}
          decoding="async"
          className="project-plate__img"
        />
        {!compact && project.badge && (
          <span className="project-plate__badge">{project.badge}</span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`project-plate project-plate--pending ${
        compact ? 'project-plate--compact' : ''
      }`}
      role="img"
      aria-label={`${project.title} screenshot pending`}
    >
      <div className="project-plate__paper-grid" aria-hidden="true" />
      <div className="project-pending">
        <span className="project-pending__corner tl" aria-hidden="true" />
        <span className="project-pending__corner tr" aria-hidden="true" />
        <span className="project-pending__corner bl" aria-hidden="true" />
        <span className="project-pending__corner br" aria-hidden="true" />

        <div className="project-pending__meta">
          <span>{project.index}</span>
          <span>{project.category.toUpperCase()}</span>
        </div>

        <div className="project-pending__center">
          <span className="project-pending__kicker">
            {project.contentPending ? '[ CONTENT PENDING ]' : '[ SCREENSHOT PENDING ]'}
          </span>
          <strong className="project-pending__title">{project.title.toUpperCase()}</strong>
          {!project.contentPending && (
            <span className="project-pending__hint">
              {project.screenshotSlotHint}
            </span>
          )}
        </div>

        <div className="project-pending__foot">
          <span>{project.year}</span>
          <span>
            {project.contentPending
              ? 'RESERVED SLOT'
              : project.deploymentNote
                ? project.deploymentNote.toUpperCase()
                : 'AWAITING CAPTURE'}
          </span>
        </div>
      </div>
    </div>
  );
});
