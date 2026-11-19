import Arrow from './Arrow.jsx';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { pages, resumeUrl } from '../site.js';

const compactMedia = '(max-width: 47.99rem)';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(compactMedia);
    const closeOnResize = (event) => {
      if (!event.matches) setOpen(false);
    };
    media.addEventListener('change', closeOnResize);
    return () => media.removeEventListener('change', closeOnResize);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointer = (event) => {
      if (!header.current?.contains(event.target)) setOpen(false);
    };
    const handleEscape = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  function closeFromLink() {
    if (!open) return;
    setOpen(false);
    toggle.current?.focus();
  }

  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <Link className="wordmark" to="/" aria-label="Sai Samay home" onClick={closeFromLink}>
          <img src="/images/signature.webp" alt="" width="212" height="144" />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          ref={toggle}
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <path d={open ? 'm6 6 12 12M18 6 6 18' : 'M3 7h18M3 12h18M3 17h18'} />
          </svg>
        </button>
        <nav id="site-navigation" className="site-nav" aria-label="Main" data-open={open}>
          <ul className="nav-items">
            {pages.map(({ path, label }) => (
              <li key={path}><NavLink to={path} onClick={closeFromLink}>{label}</NavLink></li>
            ))}
          </ul>
          <a className="button button-outline header-resume" href={resumeUrl} onClick={closeFromLink}>
            Resume <Arrow diagonal /><span className="sr-only"> PDF</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
