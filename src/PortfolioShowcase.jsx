import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const root = '/project-media/';
const still = (file, caption) => ({ kind: 'image', src: root + file, caption });
const clip = (src, poster, caption) => ({ kind: 'video', src, poster: root + poster, caption });

const projectMedia = {
  'razorpay-buildathon': [
    still('razor-control.webp', 'Recovery Control Center · synthetic payment-test data'),
    still('razor-case.webp', 'Failed-payment case and diagnosis · synthetic test data'),
    still('razor-evidence.webp', 'Audit evidence and decision lineage · local demo'),
    still('razor-governance.webp', 'Governance and safety controls · local demo'),
  ],
  'hiver-chatbot': [
    still('hiver-overview.webp', 'Original local support-agent UI · offline research prototype'),
    still('hiver-intent.webp', 'Fictional support query · intent and evidence routing'),
    still('hiver-escalation.webp', 'Explicit request for human support · escalation decision'),
  ],
  'coy-discover': [
    still('coy-desktop.webp', 'Desktop discovery · fictional profile'),
    still('coy-discover.webp', 'Mobile swipe discovery · fictional profile'),
    still('coy-mutual-match.webp', 'Mutual like reveals a match · fictional profile'),
    still('coy-matches.webp', 'Matches persist after reload · fictional profile'),
  ],
  'campus-companion': [
    clip('/demos/campus-companion-product-film.mp4', 'campus-promo.webp', 'Campus Companion product film'),
    still('campus-classrooms.webp', 'Schedule-based classroom status'),
    still('campus-timetable.webp', 'Administrative timetable editor'),
    still('campus-faculty.webp', 'Faculty dashboard · personal identifiers redacted'),
    still('campus-events.webp', 'Campus events discovery'),
    still('campus-login.webp', 'Sign-in screen'),
  ],
  req2testai: [clip('/demos/req2testai-product-film.mp4', 'req2testai-promo.webp', 'Product film · illustrative workflow')],
  helpr: [still('helpr-research.jpeg', 'Research figures 2–3 · input scene and detection results')],
  'arduino-smart-home': [
    clip('/demos/arduino-smart-home-demo.mp4', 'arduino-21.webp', 'Hardware demo'),
    still('arduino-21.webp', 'Completed Arduino prototype'),
    still('arduino-2.webp', 'Testing the sensors and LCD'),
  ],
  kiro: [
    clip('https://raw.githubusercontent.com/saisamay/K.I.R.O/main/Demo/Kiro-browser-preview.mp4', 'kiro-2.webp', 'Browser preview walkthrough'),
    still('kiro-2.webp', 'Game Scroll'),
    still('kiro-10.webp', 'Creator profile'),
    still('kiro-14.webp', 'Make Your Own Game'),
  ],
  jody: [
    still('jody-dashboard.webp', 'Dashboard · fictional test data'),
    still('jody-landing.webp', 'Landing page'),
    still('jody-mobile.webp', 'Mobile dashboard · fictional test data'),
  ],
  'beyond-words': [
    clip('/demos/beyond-words-saas-film.mp4', 'beyond-words-promo.webp', 'Beyond Words · product film with illustrative motion graphics'),
    still('beyond-studio.webp', 'Voice studio · local interface capture'),
  ],
  'interactive-portfolio': [
    still('portfolio-home.webp', 'Interactive role-selection homepage'),
  ],
  'kiro-interaction-design': [
    still('kiro-2.webp', 'Game-first feed'),
    still('kiro-10.webp', 'Creator profile'),
    still('kiro-14.webp', 'Prompt-to-play design'),
  ],
};

function Media({ asset, expanded = false, active = true }) {
  if (asset.kind === 'video') return expanded
    ? <video key={asset.src} src={asset.src} poster={asset.poster} controls playsInline preload="metadata" aria-label={asset.caption} />
    : <video key={asset.src} src={active ? asset.src : undefined} poster={asset.poster} muted playsInline preload="none" aria-hidden="true" />;
  return <img key={asset.src} src={asset.src} alt={asset.caption} loading={expanded || active ? 'eager' : 'lazy'} decoding="async" />;
}

function MediaGallery({ slug, name, active }) {
  const assets = projectMedia[slug] || [];
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const buttonRef = useRef(null);
  const asset = assets[index];
  const move = delta => setIndex(current => (current + delta + assets.length) % assets.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => { if (!active) setOpen(false); }, [active]);

  const arrows = expanded => assets.length > 1 && <>
    <button type="button" className="project-media-arrow project-media-prev" aria-label={expanded ? 'Previous expanded media' : 'Previous media'} onClick={() => move(-1)}>‹</button>
    <button type="button" className="project-media-arrow project-media-next" aria-label={expanded ? 'Next expanded media' : 'Next media'} onClick={() => move(1)}>›</button>
  </>;

  if (!asset) return <div className="project-media-unavailable">Project media will be added here.</div>;

  return <div className="project-media-gallery">
    <div className="project-media-stage" data-stack={assets.length > 1}>
      <div className="project-media-front">
        <button type="button" ref={buttonRef} className="project-media-open" aria-label={'Expand ' + asset.caption} onClick={() => setOpen(true)}>
          <Media asset={asset} active={active && !open} />
          <span className={asset.kind === 'video' ? 'project-media-play' : 'project-media-expand'} aria-hidden="true">{asset.kind === 'video' ? '▶' : '⤢'}</span>
        </button>
        {arrows(false)}
      </div>
    </div>
    <div className="project-media-caption"><span>{asset.caption}</span><span aria-label={'Media ' + (index + 1) + ' of ' + assets.length}>{index + 1} / {assets.length}</span></div>
    <dialog ref={dialogRef} className="project-media-dialog" aria-label={name + ' media viewer'}
      onClose={() => { setOpen(false); buttonRef.current?.focus({ preventScroll: true }); }}
      onClick={event => { if (event.target === dialogRef.current) setOpen(false); }}
      onKeyDown={event => {
        if (assets.length < 2 || event.target.tagName === 'VIDEO') return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      {open && <div className="project-media-dialog-inner">
        <header><h2>{name}</h2><button type="button" className="project-media-close" aria-label="Close media viewer" onClick={() => setOpen(false)} autoFocus>×</button></header>
        <div className="project-media-dialog-stage">
          <Media asset={asset} expanded />
          {arrows(true)}
        </div>
        <footer>{asset.caption} <span>{index + 1} / {assets.length}</span></footer>
      </div>}
    </dialog>
  </div>;
}

const mobileSummaries = {
  'campus-companion': 'A Flutter campus hub for timetables, classrooms, faculty, events and real-time updates.',
  req2testai: 'Upload a software requirements PDF to generate structured AI-assisted test cases.',
  'hiver-chatbot': 'An offline Hiver assignment prototype for grounded support, intent detection and trust-aware escalation, with a talking-agent concept.',
  'coy-discover': 'Next.js and SQLite prototype: swipe through fictional profiles, reveal reciprocal matches, and persist decisions.',
  'razorpay-buildathon': 'Razorpay Buildathon project: AI-assisted payment recovery with causal evidence, governance and verified outcomes.',
  'arduino-smart-home': 'Arduino Uno prototype that monitors gas, flame, rain and light, with local alarms and automatic night lighting.',
  'kiro': 'Swipe through games, play instantly, and create games from prompts in one Android platform.',
  'jody': 'A job application workspace that finds and reviews listings, then prepares tailored application materials.',
  'beyond-words': 'A voice companion that responds to the words and emotion in a conversation.',
  'kiro-interaction-design': 'A game-first feed, full-screen player, and a prompt-to-play creation flow.',
  'interactive-portfolio': 'A playful role-selection homepage, scroll-snap showcases, and responsive layouts.',
};

export default function PortfolioShowcase({ item, slug, detailPath, active, publication = false, mobile = false }) {
  if (mobile && !publication) return <article className="portfolio-card portfolio-mobile-showcase">
    <h2>{item.name}</h2>
    <MediaGallery slug={slug} name={item.name} active={active} />
    <p>{mobileSummaries[slug] || item.description}</p>
    <Link className="portfolio-button" to={detailPath} aria-label={'View ' + item.name}>View project<span aria-hidden="true">→</span></Link>
  </article>;
  return <article className="portfolio-showcase portfolio-card" data-active={active}>
    <div className="portfolio-showcase-copy">
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      {publication ? <>
        <p className="portfolio-publication-meta">{item.publicationMeta}</p>
        <p className="portfolio-publication-authors">{item.authors}</p>
        <a className="portfolio-button" href={item.actions[0][1]}>Read paper<span aria-hidden="true">→</span></a>
      </> : <Link className="portfolio-button" to={detailPath}>View {item.name}<span aria-hidden="true">→</span></Link>}
    </div>
    <MediaGallery slug={slug} name={item.name} active={active} />
  </article>;
}
