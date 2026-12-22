import { useLayoutEffect, useRef, useState } from 'react';

const roles = [
  {
    id: 'vervilo-woofback',
    company: 'Vervilo / Woofback',
    role: 'SEO Sales',
    status: 'Current',
    period: 'December 2026 – Present',
    description: 'Working in SEO sales, connecting businesses with search engine optimization services and supporting client acquisition.',
    areas: ['Sales', 'SEO'],
  },
  {
    id: 'flyrank-ai',
    company: 'FlyRank AI',
    role: 'AI Intern',
    status: 'Internship',
    period: 'June – August 2026',
    description: 'Machine learning internship focused on applied AI and building practical experience in the field.',
    areas: ['AI', 'Machine Learning'],
  },
];

export default function PortfolioExperience({ header }) {
  const trackRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll('.portfolio-experience-panel'));
    const fit = () => {
      if (!cards.length) return;
      const size = Math.max(220, Math.ceil(Math.max(...cards.map(card => card.offsetHeight))) + 16) + 'px';
      if (track.style.getPropertyValue('--experience-panel-height') === size) return;
      track.style.setProperty('--experience-panel-height', size);
      if (track.children[activeRef.current]) track.scrollTop = track.children[activeRef.current].offsetTop;
    };
    fit();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit);
    cards.forEach(card => observer?.observe(card));
    window.addEventListener('resize', fit);
    return () => { observer?.disconnect(); window.removeEventListener('resize', fit); };
  }, []);

  const select = index => {
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!slide) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ top: slide.offsetTop, behavior: reduced ? 'instant' : 'smooth' });
  };

  const onScroll = event => {
    const track = event.currentTarget;
    const index = Array.from(track.children).reduce((nearest, slide, i) =>
      Math.abs(slide.offsetTop - track.scrollTop) < Math.abs(track.children[nearest].offsetTop - track.scrollTop) ? i : nearest, 0);
    if (activeRef.current !== index) { activeRef.current = index; setActive(index); }
  };

  return <main className="portfolio-page">
    {header}
    <div className="portfolio-content">
      <div className="portfolio-experience-layout">
        <nav className="portfolio-career-nav" aria-label="Career timeline">
          <ol>
            {roles.map((role, index) => <li key={role.id} data-active={active === index}>
              <button type="button" aria-current={active === index ? 'step' : undefined} onClick={() => select(index)}>
                <span className="portfolio-career-status">{role.period}</span>
                <strong>{role.company}</strong>
                <span className="portfolio-career-role">{role.role}</span>
              </button>
            </li>)}
          </ol>
        </nav>
        <div className="portfolio-experience-detail">
          <div className="portfolio-experience-track" ref={trackRef} role="region" aria-label="Experience, scroll between roles" tabIndex={0} onScroll={onScroll}>
            {roles.map((role, index) => <section className="portfolio-experience-slide" key={role.id}>
              <article className="portfolio-card portfolio-experience-panel" data-active={active === index}>
                <div className="portfolio-experience-status" data-current={role.status === 'Current'}>{role.period}</div>
                <h2>{role.role}</h2>
                <h3>{role.company}</h3>
                <p>{role.description}</p>
                <div className="portfolio-experience-areas" aria-label="Areas of work">
                  {role.areas.map(area => <span key={area}>{area}</span>)}
                </div>
              </article>
            </section>)}
          </div>
          <p className="portfolio-experience-hint" aria-hidden="true">{active + 1} / {roles.length} · Scroll between experiences ↕</p>
        </div>
      </div>
    </div>
  </main>;
}
