import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import PortfolioShowcase from './PortfolioShowcase';
import PortfolioExperience from './PortfolioExperience';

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
      name: 'Campus Companion',
      description: 'Led a four-person team building a role-based Flutter campus app that brings timetables, available classrooms, faculty discovery, class updates and campus events into one place. The app uses Node.js, Express and MongoDB for its backend workflows.',
      demoVideo: { src: '/demos/campus-companion-product-film.mp4', poster: '/project-media/campus-promo.webp' },
      actions: [
        ['Watch product film', '/demos/campus-companion-product-film.mp4'],
        ['View source', 'https://github.com/saisamay/Real-Time-Campus-Companion'],
      ],
      credit: 'Product film and gallery use actual app screenshots supplied by Samay, with personal identifiers redacted. Room availability is schedule-derived.'
    },
    {
      name: 'Req2TestAI',
      description: 'Turn an SRS PDF into a structured test plan: AI extracts and classifies requirements, generates module-specific test cases, estimates coverage, flags potential gaps, and maps requirements to tests. Review the results and export to Excel.',
      demoVideo: { src: '/demos/req2testai-product-film.mp4', poster: '/project-media/req2testai-promo.webp' },
      actions: [
        ['Try it live', 'https://req2-test-ai.vercel.app/'],
        ['Watch product film', '/demos/req2testai-product-film.mp4'],
      ],
      credit: 'Product film uses illustrative concept visuals and sample data; it is not a recording of the live interface.'
    },
    {
      name: 'Hiver Chatbot',
      description: 'Built for a Hiver hiring assignment, this AI support research prototype classifies customer intent, retrieves relevant playbooks, checks safety and capability, and routes requests to automated handling, deeper analysis or human escalation. Emotion-aware chat and a talking-agent concept extend the design.',
      actions: [['Try public demo', 'https://hiver-portfolio-demo.onrender.com'], ['View support-agent source', 'https://github.com/saisamay/Hive-Chatbot']],
      credit: 'Public research demo with synthetic playbooks and deterministic guidance, not a live LLM or CRM integration. No Hiver or Amazon account actions, and no verified talking-agent integration.' ,
    },
    {
      name: 'Coy Discover',
      description: 'A full-stack discovery prototype built for Coy’s take-home assignment with Next.js and SQLite. Browse 30 fictional profiles, swipe to like or pass, and reveal matches only when both users like each other. Transactional persistence prevents duplicate decisions and preserves matches after reload.',
      actions: [['Try public demo', 'https://coy-discover-samay.onrender.com'], ['View source', 'https://github.com/saisamay/coy-discover']],
      credit: 'Standalone hiring exercise with fictional profiles. Visitor progress is isolated and survives reloads while the free instance is running, but may reset when the service sleeps or restarts.' ,
    },
    {
      name: 'K.I.R.O.',
      description: 'An Android game discovery platform: swipe through games, play in a shared player, and build games from prompts.',
      demoVideo: { src: '/demos/kiro-preview.mp4', poster: '/project-media/kiro-preview-poster.webp' },
      credit: 'Product concept film with illustrative gameplay; actual Android interface screenshots are shown separately.',
      actions: [
        ['Watch product film', '/demos/kiro-preview.mp4'],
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
      name: 'Razorpay Buildathon — AI Revenue Recovery',
      description: 'Built during the Razorpay Buildathon: an evidence-driven payment recovery prototype using FastAPI, PostgreSQL and Redis Streams. It reconstructs failed-payment events safely, diagnoses failure causes, recommends eligible interventions, measures causal evidence, and separates AI recommendations from policy approval and outcome verification.',
      actions: [['View source', 'https://github.com/saisamay/Razorpay']],
      credit: 'Buildathon participation project. Screens show synthetic payment-test records and local dashboard examples, not actual recovered revenue or an official Razorpay product.',
    },
    {
      name: 'Beyond Words',
      description: 'A team-built emotion-aware voice AI prototype. Speech recognition captures what was said, an Emotion2Vec+ classifier estimates vocal emotion cues, and Gemini combines the two to guide a context-aware reply delivered through text-to-speech.',
      demoVideo: { src: '/demos/beyond-words-saas-film.mp4', poster: '/project-media/beyond-words-promo.webp' },
      actions: [
        ['Watch product film', '/demos/beyond-words-saas-film.mp4'],
        ['Open voice studio (frontend)', 'https://beyond-words-kappa.vercel.app/'],
        ['View source', 'https://github.com/saisamay/Beyond_Words'],
        ['Speech emotion recognition module', 'https://github.com/saisamay/Beyond_Words-Speech-Emotion-Recognizer'],
      ],
      credit: 'Product film is a fully animated voice-first explainer with scripted example dialogue, not a recording of a live voice session. Public frontend is reachable; live voice has not been reverified. Emotion cues are estimates, not diagnoses.',
    },
  ] },
  { id: 'design-page', title: 'Designs', entries: [
    { name: 'K.I.R.O. interaction design', description: 'A game-first feed, a shared full-screen player, and a creation flow that takes an idea from prompt to playable game.' },
    { name: 'Interactive Portfolio', description: 'An interactive personal website built around a playful drag-and-drop introduction, a clean monochrome and amber visual language, scroll-snap showcases, and responsive layouts.', actions: [['Visit the homepage', '/'], ['View source', 'https://github.com/saisamay/saisamay.portfolio']] },
  ] },
  { id: 'experience-page', title: 'Experience', entries: [] },
  { id: 'publications-page', title: 'Publications', entries: [
    {
      name: 'HELPR',
      description: 'Helmet Enforcement and License Plate Reconnaissance Using YOLOv8 and EasyOCR for Real-Time Traffic Surveillance',
      publicationMeta: 'Co-author · ICMCSI 2026 · pp. 672–677',
      authors: 'Kumar Manthri, S. Sai Samay, T. N. Chandra Sahith, Anjali T.',
      actions: [['Read paper', 'https://doi.org/10.1109/ICMCSI67283.2026.11412521']],
    },
  ] },
];


const slugs = {
  'embedded-page': 'embedded', 'programming-page': 'development', 'engineering-page': 'engineering',
  'design-page': 'designs', 'experience-page': 'experience',
  'publications-page': 'publications',
};
const itemSlugs = {
  'Campus Companion': 'campus-companion', Req2TestAI: 'req2testai', 'Hiver Chatbot': 'hiver-chatbot',
  'Coy Discover': 'coy-discover', 'Razorpay Buildathon — AI Revenue Recovery': 'razorpay-buildathon',
  'K.I.R.O.': 'kiro', JODY: 'jody', 'Beyond Words': 'beyond-words',
  'Arduino Smart Home Monitoring & Alerts': 'arduino-smart-home',
  'K.I.R.O. interaction design': 'kiro-interaction-design', 'Interactive Portfolio': 'interactive-portfolio', HELPR: 'helpr',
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

function ProjectContent({ item, mobile = false }) {
  const mobilePoster = item.name === 'K.I.R.O.' ? '/project-media/kiro-2.webp' : item.name === 'Arduino Smart Home Monitoring & Alerts' ? '/project-media/arduino-21.webp' : undefined;
  return <article className="portfolio-card portfolio-detail">
    <p>{item.description}</p>
    {item.credit && <p className="portfolio-note">{item.credit}</p>}
    {item.demoVideo && <video controls playsInline preload="none" src={item.demoVideo.src}
      poster={item.demoVideo.poster || (mobile ? mobilePoster : undefined)} aria-label={item.name + ' demo video'}>
      {item.demoVideo.captions && <track kind="captions" src={item.demoVideo.captions} srcLang="en" label="English" />}
      <a href={item.demoVideo.src}>Open demo video</a>
    </video>}
    {item.actions?.length > 0 && <div className="portfolio-actions">
      {item.actions.map(([label, href]) => <a key={label} href={href} className="portfolio-button">{label}<span aria-hidden="true">→</span></a>)}
    </div>}
  </article>;
}

// The project feed is intentionally flat. Category paths still resolve old links.
const isProjectSection = section => section && !['experience-page', 'publications-page'].includes(section.id);
const projectOrder = [
  'campus-companion', 'req2testai', 'hiver-chatbot', 'coy-discover',
  'arduino-smart-home', 'kiro', 'jody', 'beyond-words', 'razorpay-buildathon',
  'kiro-interaction-design', 'interactive-portfolio',
];
const projectEntries = sections.filter(isProjectSection).flatMap(section =>
  section.entries.map(item => ({ section, item, slug: itemSlugs[item.name] })))
  .sort((a, b) => projectOrder.indexOf(a.slug) - projectOrder.indexOf(b.slug));
const projectHash = slug => '#project-' + slug;
const publicationEntries = sections.filter(section => section.id === 'publications-page').flatMap(section => section.entries.map(item => ({ section, item, slug: itemSlugs[item.name] })));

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

function ProjectFeed({ initialSection, requestedSlug, publications = false }) {
  const entries = publications ? publicationEntries : projectEntries;
  const noun = publications ? 'publications' : 'projects';
  const regionRef = useRef(null);
  const initialIndex = Math.max(0, entries.findIndex(entry => requestedSlug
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
    if (distance <= 1 && entries[nearest]) {
      const hash = publications ? '#publication-' + entries[nearest].slug : projectHash(entries[nearest].slug);
      if (location.hash !== hash) navigate({ pathname: location.pathname, search: location.search, hash }, { replace: true, preventScrollReset: true });
    }
  };

  return <main className="portfolio-page">
    <PortfolioHeader title={publications ? 'Publications' : 'My Projects'} description={publications ? 'Research and technical writing.' : 'Selected work in software, applied AI, and interaction design.'} />
    <div className="portfolio-content">
      <div className="portfolio-project-feed" ref={regionRef} role="region" tabIndex={0}
        aria-label={publications ? 'Publications, scroll to move between papers' : 'Projects, scroll to move between projects'} onScroll={onScroll}>
        {entries.map(({ section, item, slug }) => <section className="portfolio-project-slide" key={slug}>
          <div className="portfolio-project-slide-content">
            <PortfolioShowcase item={item} slug={slug} detailPath={pathOf(section) + '/' + slug} active={entries[index]?.slug === slug} publication={publications} />
          </div>
        </section>)}
      </div>
      {(!publications || entries.length > 1) && <div className="portfolio-project-feed-footer">
        <span aria-hidden="true">{index + 1} / {entries.length} · Scroll between {noun} ↕</span>
      </div>}
    </div>
  </main>;
}

// Phone layout uses the document's natural scroll; large cards never trap a swipe.
function MobileProjectFeed({ initialSection, requestedSlug, publications = false }) {
  const entries = publications ? publicationEntries : projectEntries;
  const initialIndex = Math.max(0, entries.findIndex(entry => requestedSlug
    ? entry.slug === requestedSlug : entry.section.id === initialSection));
  const [index, setIndex] = useState(initialIndex);
  const regionRef = useRef(null);
  const controlsRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const ownHash = useRef(null);
  const settling = useRef(false);

  useEffect(() => {
    if (ownHash.current === location.hash) { ownHash.current = null; return; }
    setIndex(initialIndex);
    settling.current = true;
    const frame = requestAnimationFrame(() => {
      const slide = regionRef.current?.children[initialIndex];
      if (slide && initialIndex > 0) slide.scrollIntoView({ block: 'start', behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      settling.current = false;
    });
    return () => { cancelAnimationFrame(frame); settling.current = false; };
  }, [initialIndex, location.pathname, location.hash]);

  useEffect(() => {
    if (publications) return;
    let timer;
    const read = () => {
      const cards = Array.from(regionRef.current?.children || []);
      if (!cards.length) return;
      const edge = (controlsRef.current?.getBoundingClientRect().bottom || 64) + 20;
      let active = 0;
      cards.forEach((card, i) => { if (card.getBoundingClientRect().top <= edge) active = i; });
      setIndex(active);
      const hash = projectHash(entries[active].slug);
      if (location.hash !== hash) {
        ownHash.current = hash;
        navigate({ pathname: location.pathname, search: location.search, hash }, { replace: true, preventScrollReset: true });
      }
    };
    const onScroll = () => {
      if (settling.current) return;
      clearTimeout(timer);
      timer = setTimeout(read, 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', onScroll); };
  }, [location.hash, location.pathname, location.search, navigate, publications, entries]);

  const move = delta => {
    const next = Math.max(0, Math.min(entries.length - 1, index + delta));
    const card = regionRef.current?.children[next];
    if (!card) return;
    card.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return <main className="portfolio-page mobile-showcase-page" data-publication={publications}>
    <PortfolioHeader title={publications ? 'Publications' : 'My Projects'} description={publications ? 'Research and technical writing.' : 'Selected work in software, applied AI, and interaction design.'} />
    <div className="portfolio-content">
      {!publications && <div className="portfolio-mobile-project-controls" ref={controlsRef} aria-label="Browse projects">
        <button type="button" aria-label="Previous project" disabled={index === 0} onClick={() => move(-1)}>↑</button>
        <span aria-live="polite">{index + 1} / {entries.length} · Scroll to explore</span>
        <button type="button" aria-label="Next project" disabled={index === entries.length - 1} onClick={() => move(1)}>↓</button>
      </div>}
      <div className="mobile-project-feed" ref={regionRef} data-projects={!publications} role="region" aria-label={publications ? 'Publications' : 'Projects'}>
        {entries.map(({ section, item, slug }) => <section key={slug} className="mobile-project-slide">
          <PortfolioShowcase item={item} slug={slug} detailPath={pathOf(section) + '/' + slug} active publication={publications} mobile />
        </section>)}
      </div>
    </div>
  </main>;
}

export default function PortfolioProjects({ publications = false, mobile = false }) {
  const Feed = mobile ? MobileProjectFeed : ProjectFeed;
  const { hash } = useLocation();
  const { sectionSlug, itemSlug } = useParams();
  if (publications) {
    const requestedSlug = hash.startsWith('#publication-') ? hash.slice('#publication-'.length) : undefined;
    return <Feed key="publications" requestedSlug={requestedSlug} publications />;
  }
  const section = publications ? sections.find(entry => entry.id === 'publications-page')
    : sections.find(entry => slugs[entry.id] === sectionSlug);
  if (!sectionSlug && !publications && hash) {
    const legacy = sections.find(entry => '#' + entry.id === hash);
    if (legacy) return <Navigate replace to={pathOf(legacy)} />;
  }
  if (sectionSlug === 'publications') return <Navigate replace to="/publications" />;
  if (sectionSlug === 'experience') {
    if (itemSlug) return <Navigate replace to="/projects/experience" />;
    return <PortfolioExperience header={<PortfolioHeader title="Experience" description="My journey through technology and business." />} />;
  }
  if (sectionSlug && !section) return <Navigate replace to="/projects" />;
  const item = itemSlug && section?.entries.find(entry => itemSlugs[entry.name] === itemSlug);
  if (itemSlug && !item) return <Navigate replace to={section ? pathOf(section) : '/projects'} />;

  if (item) return <main className="portfolio-page">
    <PortfolioHeader title={item.name} description={section.title} />
    <div className="portfolio-content">
      <Link className="portfolio-back" to={isProjectSection(section) ? '/projects' + projectHash(itemSlugs[item.name]) : pathOf(section)}>← Back to {isProjectSection(section) ? 'Projects' : section.title}</Link>
      <ProjectContent item={item} mobile={mobile} />
    </div>
  </main>;

  if (!publications && (!section || isProjectSection(section))) {
    const requestedSlug = hash.startsWith('#project-') ? hash.slice('#project-'.length) : undefined;
    return <Feed key="projects" initialSection={section?.id} requestedSlug={requestedSlug} />;
  }

  // Experience and Publications remain independent portfolio pages.
  return <main className="portfolio-page">
    <PortfolioHeader title={section.title} description={publications ? 'Research and technical writing.' : undefined} />
    <div className="portfolio-content">
      <div className="portfolio-grid">
        {section.entries.map(entry => <ProjectCard key={entry.name} section={section} item={entry} publication={publications} />)}
      </div>
    </div>
  </main>;
}
