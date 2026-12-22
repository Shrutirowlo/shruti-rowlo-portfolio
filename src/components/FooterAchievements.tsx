import { memo, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/portfolio';
import { LiveClock } from './LiveClock';

interface FooterAchievementsProps {
  hasPublicEmail: boolean;
}

export const FooterAchievements = memo(function FooterAchievements({
  hasPublicEmail,
}: FooterAchievementsProps) {
  const [achIdx, setAchIdx] = useState(0);
  const [achSwitching, setAchSwitching] = useState(false);

  // Retro CRT channel-switching for Achievements (every 4 seconds)
  useEffect(() => {
    const count = SITE_CONFIG.achievements.length;
    if (count <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let swapTimeout: number | undefined;
    let settleTimeout: number | undefined;

    const interval = window.setInterval(() => {
      setAchSwitching(true);
      swapTimeout = window.setTimeout(() => {
        setAchIdx((i) => (i + 1) % count);
      }, 130);
      settleTimeout = window.setTimeout(() => {
        setAchSwitching(false);
      }, 300);
    }, 4000);

    return () => {
      window.clearInterval(interval);
      if (swapTimeout !== undefined) window.clearTimeout(swapTimeout);
      if (settleTimeout !== undefined) window.clearTimeout(settleTimeout);
    };
  }, []);

  const activeAchievement = SITE_CONFIG.achievements[achIdx] ?? SITE_CONFIG.achievements[0];
  const activeChannel = `CH ${String(achIdx + 1).padStart(2, '0')}`;

  return (
    <div className="crt-footer__screen">
      <div className="crt-scanlines crt-scanlines--subtle" aria-hidden="true" />
      <div
        className={`crt-static-burst ${achSwitching ? 'crt-static-burst--active' : ''}`}
        aria-hidden="true"
      />

      <div className="crt-footer__top">
        <div className="crt-footer__header">
          <h2 className="crt-footer__title">ACHIEVEMENTS</h2>
          <span className="crt-channel-badge" aria-live="off">
            {activeChannel}
          </span>
        </div>

        <div
          className="achievement-stage"
          aria-label="Verified achievements"
          aria-live="polite"
        >
          <div
            key={activeChannel}
            className={`achievement-slide ${achSwitching ? 'achievement-slide--switching' : ''}`}
          >
            <span className="achievement-slide__count">{activeAchievement.label}</span>
            <span className="achievement-slide__title">{activeAchievement.title}</span>
          </div>
        </div>
      </div>

      <div className="crt-footer__bottom">
        <nav className="crt-footer__links" aria-label="Footer navigation">
          <a href={SITE_CONFIG.contact.github} target="_blank" rel="noreferrer">
            + GITHUB
          </a>
          <a href={SITE_CONFIG.contact.linkedin} target="_blank" rel="noreferrer">
            + LINKEDIN
          </a>
          {SITE_CONFIG.contact.resumeUrl && (
            <a
              href={SITE_CONFIG.contact.resumeUrl}
              download={SITE_CONFIG.contact.resumeFilename}
            >
              + RESUME
            </a>
          )}
          {hasPublicEmail ? (
            <a href={`mailto:${SITE_CONFIG.contact.email}`}>+ EMAIL</a>
          ) : (
            <a href="#contact">+ CONTACT FORM</a>
          )}
        </nav>

        <div className="crt-footer__meta">
          <LiveClock inverted />
          <span className="crt-footer__copy">©{SITE_CONFIG.identity.copyrightYear}</span>
        </div>
      </div>
    </div>
  );
});
