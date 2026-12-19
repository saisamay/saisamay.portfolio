import { useEffect } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';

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
      <Link className="portfolio-back" to={pathOf(section)}>← Back to {section.title}</Link>
      <ProjectContent item={item} />
    </div>
  </main>;

  return <main className="portfolio-page">
    <PortfolioHeader title={publications ? 'Publications' : 'My Projects'} description={publications ? 'Research and technical writing.' : 'Selected work in software, applied AI, and interaction design.'} />
    <div className="portfolio-content">
      {section ? <>
        {!publications && <h2 className="portfolio-section-title">
          <Link to="/projects" aria-label={'Close ' + section.title + ' and return to projects'}><span aria-hidden="true">▼</span>{section.title}</Link>
        </h2>}
        <div className="portfolio-grid">
          {section.entries.map(entry => {
            const action = publications ? entry.actions?.[0] : ['View ' + entry.name, pathOf(section) + '/' + itemSlugs[entry.name]];
            return <article className="portfolio-card" key={entry.name}>
              <h3>{entry.name}</h3>
              <p>{entry.description}</p>
              {action && (publications
                ? <a className="portfolio-button" href={action[1]}>{action[0]}<span aria-hidden="true">→</span></a>
                : <Link className="portfolio-button" to={action[1]}>{action[0]}<span aria-hidden="true">→</span></Link>)}
            </article>;
          })}
          {!section.entries.length && <p>Selected photographs will be added here.</p>}
        </div>
      </> : <nav aria-label="Project sections">
        {sections.filter(entry => entry.id !== 'publications-page').map(entry => (
          <Link className="portfolio-category" key={entry.id} to={pathOf(entry)}>
            <span aria-hidden="true">▶</span>{entry.title}
          </Link>
        ))}
      </nav>}
    </div>
  </main>;
}
