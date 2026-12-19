import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const sections = [
  ['programming-page', 'Development', [
    ['K.I.R.O.', 'An Android game discovery platform: swipe through games, play in a shared player, and build games from prompts. The backend verifies rewards.', 'https://kiro-public.vercel.app'],
    ['JODY', 'A job application workspace that deduplicates listings, reviews employer signals, and prepares tailored application materials for human approval.', 'https://github.com/saisamay/JODY--Job-Applying-Buddy'],
  ]],
  ['engineering-page', 'Engineering', [
    ['Beyond Words', 'A voice companion prototype that uses both the transcript and vocal emotion cues to respond to what someone said and how they said it.', null],
  ]],
  ['design-page', 'Design', [
    ['K.I.R.O. interaction design', 'A game-first feed, a shared full-screen player, and a creation flow that takes an idea from prompt to playable game.', null],
  ]],
  ['publications-page', 'Publications', [
    ['HELPR', 'Helmet Enforcement and License Plate Reconnaissance. ICMCSI 2026, pp. 672–677.', 'https://doi.org/10.1109/ICMCSI67283.2026.11412521'],
  ]],
];

export default function PortfolioProjects() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = hash === '#photography-page' ? 'publications-page' : hash.slice(1);
    const section = document.getElementById(id);
    if (!section) return;
    section.open = true;
    const frame = requestAnimationFrame(() => section.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return <main>
    <header className="page-header container">
      <h1>My Projects</h1>
      <p className="subtitle">Selected work in software, applied AI, and interaction design.</p>
    </header>
    {sections.map(([id, heading, entries], index) => (
      <details key={id} id={id} open={index === 0 || undefined}>
        <summary className="section-title project-section">{heading}</summary>
        <div className="project-section-content container">
          <ul className="project-list">
            {entries.map(([name, description, link]) => (
              <li key={name} className="project-card">
                <div className="project-info">
                  <h3>{name}</h3>
                  <p>{description}</p>
                  {link && <a href={link} className="project-link">View {name}</a>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </details>
    ))}
  </main>;
}
