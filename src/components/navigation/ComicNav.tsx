import { useEffect, useState } from 'react';
import { CHAPTERS } from '../../data/portfolioData';
import './ComicNav.css';

interface ComicNavProps {
  onNavigate: (sectionId: string) => void;
}

export function ComicNav({ onNavigate }: ComicNavProps) {
  const [activeIdx, setActiveIdx] = useState(1); // default to Chapter 02 after intro
  const [progress, setProgress] = useState(0);
  const [stampKey, setStampKey] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      const probe = scrollTop + window.innerHeight * 0.36;
      let current = 1;
      CHAPTERS.forEach((ch, idx) => {
        if (ch.id === 'intro') return;
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= probe) {
          current = idx;
        }
      });
      setActiveIdx((prev) => {
        if (prev !== current) setStampKey((k) => k + 1);
        return current;
      });
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (id === 'intro') return;
    onNavigate(id);
  };

  const activeChapter = CHAPTERS[activeIdx] || CHAPTERS[1];

  return (
    <>
      <div className="story-progress" aria-hidden="true">
        <div
          className="story-progress__fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="comic-nav" role="banner">
        <a
          href="#home"
          className="comic-nav__brand"
          aria-label="Kanishk: The Making of a Developer"
          onClick={(e) => handleLink(e, 'home')}
        >
          <span className="comic-nav__mark">K</span>
          <span className="comic-nav__name">KANISHK</span>
        </a>

        {/* Active Act / Chapter Stamp */}
        <div
          key={stampKey}
          className="comic-nav__counter ink-stamp-pop"
          aria-live="polite"
        >
          <span className="comic-nav__act">{activeChapter.act}</span>
          <span className="comic-nav__counter-num">CH {activeChapter.label}</span>
          <span className="comic-nav__ch-title">{activeChapter.shortTitle}</span>
        </div>

        <div className="comic-nav__actions">
          <a
            href="#projects"
            onClick={(e) => handleLink(e, 'projects')}
            className="comic-nav__skip"
            data-cursor="POUR"
            data-cursor-accent="#2AA9E0"
          >
            Skip to Projects →
          </a>

          <button
            type="button"
            className="comic-nav__toggle"
            style={{ display: 'inline-flex' }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close chapter index' : 'Open chapter index'}
          >
            {menuOpen ? '✕' : 'INDEX'}
          </button>
        </div>

        {menuOpen && (
          <div
            className="comic-nav__drawer torn-paper"
            style={{ maxWidth: 420, left: 'auto' }}
            role="navigation"
            aria-label="All 14 chapters"
          >
            {CHAPTERS.filter((c) => c.id !== 'intro').map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={(e) => handleLink(e, ch.id)}
                className={`comic-nav__drawer-link ${
                  activeChapter.id === ch.id ? 'is-active' : ''
                }`}
              >
                <span className="comic-nav__drawer-num">{ch.num}</span>
                <span>{ch.shortTitle}</span>
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
