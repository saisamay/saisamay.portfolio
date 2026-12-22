import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import PortfolioShowcase from './PortfolioShowcase';

const sections = [
  { id: 'embedded-page', title: 'Embedded', entries: [
    {
      name: 'Arduino Smart Home Monitoring & Alerts',
      description: 'An Arduino Uno prototype that reads gas/smoke, flame, rain, and ambient light sensors. It prioritizes local alarms on the LCD, buzzer, and warning LED, and switches on a night-light in low light.',
      demoVideo: { src: '/demos/arduino-smart-home-demo.mp4' },
      actions: [['Open demo video', '/demos/arduino-smart-home-demo.mp4']],
      credit: 'DIY smart-home reference: Dharani Creations. Educational prototype, not a certified alarm system.',
    },
  ] },
  { id: 'programming-page', title: 'Development', entries: [
    {
      name: 'K.I.R.O.',
      description: 'An Android game discovery platform: swipe through games, play in a shared player, and build games from prompts.',
      demoVideo: { src: 'https://raw.githubusercontent.com/saisamay/K.I.R.O/main/Demo/Kiro-browser-preview.mp4' },
      actions: [
        ['Watch browser walkthrough', 'https://github.com/saisamay/K.I.R.O/blob/main/Demo/Kiro-browser-preview.mp4'],
        ['Download offline Android preview', 'https://github.com/saisamay/K.I.R.O/raw/refs/heads/main/APK/Kiro-preview.apk'],
        ['View source', 'https://github.com/saisamay/K.I.R.O'],
      ],
    },
    {
      name: 'JODY',
      description: 'A job application workspace that deduplicates listings, reviews employer signals, and prepares tailored application materials for human approval.',
      actions: [['View source', 'https://github.com/saisamay/JODY--Job-Applying-Buddy']],
    },
  ] },
  { id: 'engineering-page', title: 'Engineering', entries: [
    {
      name: 'Beyond Words',
      description: 'A team-built voice companion prototype that uses both the transcript and vocal emotion cues to respond to what someone said and how they said it.',
      actions: [['View source', 'https://github.com/saisamay/Beyond_Words']],
    },
  ] },
  { id: 'design-page', title: 'Designs', entries: [
    { name: 'K.I.R.O. interaction design', description: 'A game-first feed, a shared full-screen player, and a creation flow that takes an idea from prompt to playable game.' },
  ] },
  { id: 'experience-page', title: 'Experience', entries: [
    { name: 'AI Intern · FlyRank AI', description: 'Machine learning internship.' },
  ] },
  { id: 'photography-page', title: 'Photography', entries: [] },
  { id: 'publications-page', title: 'Publications', entries: [
    { name: 'HELPR', description: 'Helmet Enforcement and License Plate Reconnaissance. ICMCSI 2026, pp. 672–677.', actions: [['Read paper', 'https://doi.org/10.1109/ICMCSI67283.2026.11412521']] },
  ] },
];


const slugs = {
  'embedded-page': 'embedded', 'programming-page': 'development', 'engineering-page': 'engineering',
  'design-page': 'designs', 'experience-page': 'experience', 'photography-page': 'photography',
  'publications-page': 'publications',
};
const itemSlugs = {
  'K.I.R.O.': 'kiro', JODY: 'jody', 'Beyond Words': 'beyond-words',
  'Arduino Smart Home Monitoring & Alerts': 'arduino-smart-home',
  'K.I.R.O. interaction design': 'kiro-interaction-design', 'AI Intern · FlyRank AI': 'flyrank-ai',
};
const pathOf = section => section.id === 'publications-page' ? '/publications' : '/projects/' + slugs[section.id];

export function PortfolioHeader({ title, description }) {
  return <header className="portfolio-header"><h1>{title}</h1>{description && <p>{description}</p>}</header>;
}

export function PortfolioScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname !== '/') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function ProjectContent({ item }) {
  return <article className="portfolio-card portfolio-detail">
    <p>{item.description}</p>
    {item.credit && <p className="portfolio-note">{item.credit}</p>}
    {item.demoVideo && <video controls playsInline preload="none" src={item.demoVideo.src}
      poster={item.demoVideo.poster} aria-label={item.name + ' demo video'}>
      {item.demoVideo.captions && <track kind="captions" src={item.demoVideo.captions} srcLang="en" label="English" />}
      <a href={item.demoVideo.src}>Open demo video</a>
    </video>}
    {item.actions?.length > 0 && <div className="portfolio-actions">
      {item.actions.map(([label, href]) => <a key={label} href={href} className="portfolio-button">{label}<span aria-hidden="true">→</span></a>)}
    </div>}
  </article>;
}

// The project feed is intentionally flat. Category paths still resolve old links.
const isProjectSection = section => section && !['experience-page', 'photography-page', 'publications-page'].includes(section.id);
const projectEntries = sections.filter(isProjectSection).flatMap(section =>
  section.entries.map(item => ({ section, item, slug: itemSlugs[item.name] })));
const projectHash = slug => '#project-' + slug;

function ProjectCard({ section, item, publication = false, heading: Heading = 'h3' }) {
  const action = publication ? item.actions?.[0] : ['View ' + item.name, pathOf(section) + '/' + itemSlugs[item.name]];
  return <article className="portfolio-card">
    <Heading>{item.name}</Heading>
    <p>{item.description}</p>
    {action && (publication
      ? <a className="portfolio-button" href={action[1]}>{action[0]}<span aria-hidden="true">→</span></a>
      : <Link className="portfolio-button" to={action[1]}>{action[0]}<span aria-hidden="true">→</span></Link>)}
  </article>;
}

function ProjectOverview() {
  const openingRef = useRef(null);
  const touchStart = useRef(null);
  const navigate = useNavigate();
  const first = projectEntries[0];
  const target = '/projects' + projectHash(first.slug);

  useEffect(() => {
    const region = openingRef.current;
    if (!region) return;
    const onWheel = event => {
      if (event.ctrlKey || event.deltaY <= 8 || Math.abs(event.deltaX) > event.deltaY) return;
      event.preventDefault();
      navigate(target, { replace: true, preventScrollReset: true });
    };
    region.addEventListener('wheel', onWheel, { passive: false });
    return () => region.removeEventListener('wheel', onWheel);
  }, [navigate, target]);

  return <main className="portfolio-page">
    <PortfolioHeader title="My Projects" description="Selected work in software, applied AI, and interaction design." />
    <div className="portfolio-content">
      <div className="portfolio-project-opening" ref={openingRef} tabIndex={0} role="region" aria-label="Project overview, scroll down to explore"
        onTouchStart={event => { touchStart.current = event.touches[0]?.clientY ?? null; }}
        onTouchEnd={event => {
          if (touchStart.current != null && touchStart.current - (event.changedTouches[0]?.clientY ?? touchStart.current) > 42) navigate(target, { replace: true, preventScrollReset: true });
          touchStart.current = null;
        }}
        onKeyDown={event => {
          if (event.target !== event.currentTarget || !['ArrowDown', 'PageDown', ' '].includes(event.key)) return;
          event.preventDefault(); navigate(target, { replace: true, preventScrollReset: true });
        }}>
        <div className="portfolio-project-slide-content">
          <ProjectCard section={first.section} item={first.item} heading="h2" />
        </div>
      </div>
      <div className="portfolio-project-feed-footer">
        <Link className="portfolio-explore" to={target} replace>Scroll to explore projects ↓</Link>
        <Link className="portfolio-back" to="/projects/photography">Photography</Link>
      </div>
    </div>
  </main>;
}

function ProjectFeed({ initialSection, requestedSlug }) {
  const regionRef = useRef(null);
  const initialIndex = Math.max(0, projectEntries.findIndex(entry => requestedSlug
    ? entry.slug === requestedSlug : entry.section.id === initialSection));
  const indexRef = useRef(initialIndex);
  const [index, setIndex] = useState(initialIndex);
  const location = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    const region = regionRef.current;
    if (!region) return;
    const content = Array.from(region.querySelectorAll('.portfolio-project-slide-content'));
    const fit = () => {
      if (!content.length) return;
      const height = Math.ceil(Math.max(...content.map(node => node.getBoundingClientRect().height))) + 2;
      const next = Math.max(200, height) + 'px';
      if (region.style.getPropertyValue('--project-panel-height') === next) return;
      region.style.setProperty('--project-panel-height', next);
      const target = region.children[indexRef.current];
      if (target) region.scrollTop = target.offsetTop;
    };
    fit();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit);
    content.forEach(node => observer?.observe(node));
    window.addEventListener('resize', fit);
    return () => { observer?.disconnect(); window.removeEventListener('resize', fit); };
  }, []);

  useLayoutEffect(() => {
    const region = regionRef.current;
    if (!region) return;
    const target = region.children[initialIndex];
    indexRef.current = initialIndex;
    setIndex(initialIndex);
    if (target && Math.abs(region.scrollTop - target.offsetTop) > 1) region.scrollTop = target.offsetTop;
  }, [initialIndex, location.key]);

  const onScroll = event => {
    const region = event.currentTarget;
    let nearest = 0;
    let distance = Infinity;
    Array.from(region.children).forEach((slide, i) => {
      const delta = Math.abs(slide.offsetTop - region.scrollTop);
      if (delta < distance) { nearest = i; distance = delta; }
    });
    if (indexRef.current !== nearest) { indexRef.current = nearest; setIndex(nearest); }
    // Update the address only once a card has landed, so browser Back restores it.
    if (distance <= 1 && projectEntries[nearest]) {
      const hash = projectHash(projectEntries[nearest].slug);
      if (location.hash !== hash) navigate({ pathname: location.pathname, search: location.search, hash }, { replace: true, preventScrollReset: true });
    }
  };

  return <main className="portfolio-page">
    <PortfolioHeader title="My Projects" description="Selected work in software, applied AI, and interaction design." />
    <div className="portfolio-content">
      <div className="portfolio-project-feed" ref={regionRef} role="region" tabIndex={0}
        aria-label="Projects, scroll to move between projects" onScroll={onScroll}>
        {projectEntries.map(({ section, item, slug }) => <section className="portfolio-project-slide" key={slug}>
          <div className="portfolio-project-slide-content">
            <PortfolioShowcase item={item} slug={slug} detailPath={pathOf(section) + '/' + slug} active={projectEntries[index]?.slug === slug} />
          </div>
        </section>)}
      </div>
      <div className="portfolio-project-feed-footer">
        <span aria-hidden="true">{index + 1} / {projectEntries.length} · Scroll between projects ↕</span>
        <div className="portfolio-project-footer-links"><Link className="portfolio-back" to="/projects" replace>Overview</Link><Link className="portfolio-back" to="/projects/photography">Photography</Link></div>
      </div>
    </div>
  </main>;
}

export default function PortfolioProjects({ publications = false }) {
  const { hash } = useLocation();
  const { sectionSlug, itemSlug } = useParams();
  const section = publications ? sections.find(entry => entry.id === 'publications-page')
    : sections.find(entry => slugs[entry.id] === sectionSlug);
  if (!sectionSlug && !publications && hash) {
    const legacy = sections.find(entry => '#' + entry.id === hash);
    if (legacy) return <Navigate replace to={pathOf(legacy)} />;
  }
  if (sectionSlug === 'publications') return <Navigate replace to="/publications" />;
  if (sectionSlug && !section) return <Navigate replace to="/projects" />;
  const item = itemSlug && section?.entries.find(entry => itemSlugs[entry.name] === itemSlug);
  if (itemSlug && !item) return <Navigate replace to={section ? pathOf(section) : '/projects'} />;

  if (item) return <main className="portfolio-page">
    <PortfolioHeader title={item.name} description={section.title} />
    <div className="portfolio-content">
      <Link className="portfolio-back" to={isProjectSection(section) ? '/projects' + projectHash(itemSlugs[item.name]) : pathOf(section)}>← Back to {isProjectSection(section) ? 'Projects' : section.title}</Link>
      <ProjectContent item={item} />
    </div>
  </main>;

  if (!publications && (!section || isProjectSection(section))) {
    const requestedSlug = hash.startsWith('#project-') ? hash.slice('#project-'.length) : undefined;
    if (!section && !requestedSlug) return <ProjectOverview />;
    return <ProjectFeed initialSection={section?.id} requestedSlug={requestedSlug} />;
  }

  // Experience, Photography and Publications remain independent portfolio pages.
  return <main className="portfolio-page">
    <PortfolioHeader title={section.title} description={publications ? 'Research and technical writing.' : undefined} />
    <div className="portfolio-content">
      <div className="portfolio-grid">
        {section.entries.map(entry => <ProjectCard key={entry.name} section={section} item={entry} publication={publications} />)}
        {!section.entries.length && <p>Selected photographs will be added here.</p>}
      </div>
      {section.id === 'photography-page' && <Link className="portfolio-back" to="/projects">← Back to Projects</Link>}
    </div>
  </main>;
}
