import { memo, useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { ScrambleText } from './ScrambleText';

interface HeaderProps {
  onDarkSection: boolean;
}

const NAV_ITEMS = [
  { label: 'WORK', href: '#work' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERTISE', href: '#expertise' },
];

export const Header = memo(function Header({ onDarkSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'site-header--scrolled' : ''} ${
          onDarkSection && !menuOpen ? 'site-header--inverted' : ''
        }`}
      >
        <a
          href="#hero"
          className="site-header__brand"
          onClick={(e) => handleLinkClick(e, '#hero')}
          aria-label="Shruti Rowlo"
        >
          <span className="site-header__brand-line">{SITE_CONFIG.identity.firstName}</span>
          <span className="site-header__brand-line">
            <span>{SITE_CONFIG.identity.lastNamePrefix}</span>
            <span className="font-script site-header__brand-script">
              {SITE_CONFIG.identity.lastNameScript}
            </span>
          </span>
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="site-header__link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              <span className="site-header__plus" aria-hidden="true">+</span>
              <ScrambleText text={item.label} />
            </a>
          ))}
        </nav>

        <div className="site-header__right">
          <a
            href="#contact"
            className="site-header__contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            <ScrambleText text="CONTACT" />
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="site-header__toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <nav
        id="mobile-nav"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__inner">
          <div className="mobile-drawer__links">
            {[
              ...NAV_ITEMS,
              { label: 'JOURNEY', href: '#journey' },
              { label: 'APPROACH', href: '#approach' },
              { label: 'CONTACT', href: '#contact' },
            ].map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer__link"
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                <span className="mobile-drawer__idx">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="mobile-drawer__meta">
            <a href={SITE_CONFIG.contact.github} target="_blank" rel="noreferrer">
              + GITHUB
            </a>
            <a href={SITE_CONFIG.contact.linkedin} target="_blank" rel="noreferrer">
              + LINKEDIN
            </a>
            {SITE_CONFIG.contact.resumeUrl ? (
              <a
                href={SITE_CONFIG.contact.resumeUrl}
                download={SITE_CONFIG.contact.resumeFilename}
              >
                + RESUME
              </a>
            ) : (
              <span className="text-muted">+ {SITE_CONFIG.contact.resumeLabel}</span>
            )}
          </div>
        </div>
      </nav>
    </>
  );
});
