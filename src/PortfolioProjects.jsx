import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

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

export default function PortfolioProjects() {
  const { hash } = useLocation();
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (!section) return;
    section.open = true;
    const frame = requestAnimationFrame(() => section.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return <main>
    <header className="page-header container">
      <h1>My Projects</h1>
      <p className="subtitle">Selected work in software, applied AI, and interaction design.</p>
      <nav className="portfolio-section-links" aria-label="Portfolio sections">
        {sections.map(({ id, title }) => <Link key={id} to={'/projects#' + id}>{title}</Link>)}
      </nav>
    </header>
    {sections.map(({ id, title, entries }, index) => (
      <details key={id} id={id} open={index === 0 || undefined}>
        <summary className="section-title project-section">{title}</summary>
        <div className="project-section-content container">
          {entries.length ? (
            <ul className="project-list">
              {entries.map(({ name, description, credit, demoVideo, actions = [] }) => (
                <li key={name} className="project-card">
                  <div className="project-info">
                    <h3>{name}</h3>
                    <p>{description}</p>
                    {credit && <small>{credit}</small>}
                    {demoVideo && <video controls playsInline preload="none" src={demoVideo.src}
                      poster={demoVideo.poster} aria-label={name + ' demo video'}>
                      {demoVideo.captions && <track kind="captions" src={demoVideo.captions} srcLang="en" label="English" />}
                      <a href={demoVideo.src}>Open demo video</a>
                    </video>}
                    {actions.length > 0 && <div className="project-actions" aria-label={name + ' links'}>
                      {actions.map(([label, href]) => <a key={label} href={href} className="project-link">{label}</a>)}
                    </div>}
                  </div>
                </li>
              ))}
            </ul>
          ) : <p>Selected photographs will be added here.</p>}
        </div>
      </details>
    ))}
  </main>;
}
