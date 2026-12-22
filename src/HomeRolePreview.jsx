import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const project = slug => '/projects#project-' + slug;
const media = '/project-media/';

// These are entry points into the same projects and publications, not separate copies.
export const HOME_ROLES = {
  Engineer: {
    headline: 'Some assembly required.',
    copy: 'I like making code do things in the real world. A few wires, a handful of sensors, and a lot of curiosity.',
    work: [{ name: 'Arduino Smart Home', detail: 'Hardware demo · sensors, LCD and alerts', image: media + 'arduino-21.webp', to: project('arduino-smart-home') }],
    cta: 'Explore the build', to: project('arduino-smart-home'),
  },
  Designer: {
    headline: 'Pixels with a purpose.',
    copy: 'I sketch, prototype and obsess over the tiny details that make an interface feel just right.',
    work: [
      { name: 'K.I.R.O. interaction design', detail: 'Figma UI · implemented design preview', image: media + 'kiro-10.webp', to: project('kiro-interaction-design') },
      { name: 'This portfolio', detail: 'Interactive personal site · live design', image: media + 'portfolio-home.webp', to: project('interactive-portfolio') },
    ],
    cta: 'Explore my designs', to: project('kiro-interaction-design'),
  },
  Researcher: {
    headline: 'But what if we tried…?',
    copy: 'Curiosity turns into questions, questions turn into experiments, and sometimes those experiments turn into a paper.',
    work: [{ name: 'HELPR', detail: 'Computer vision · published research', image: media + 'helpr-research.jpeg', to: '/publications#publication-helpr' }],
    cta: 'Explore my research', to: '/publications#publication-helpr',
  },
  Developer: {
    headline: 'It worked on my machine. Now try yours.',
    copy: 'I enjoy building apps, breaking things, fixing them, and turning ideas into software people can actually use.',
    work: [
      { name: 'K.I.R.O.', detail: 'Android · social gaming', image: media + 'kiro-2.webp', to: project('kiro') },
      { name: 'JODY', detail: 'Full stack · career tools', image: media + 'jody-dashboard.webp', to: project('jody') },
      { name: 'Beyond Words', detail: 'Applied AI · voice companion', image: media + 'beyond-studio.webp', to: project('beyond-words') },
    ],
    cta: 'Explore my projects', to: project('kiro'),
    extra: { label: 'GitHub ↗', href: 'https://github.com/saisamay' },
  },
};

function WorkCard({ work }) {
  const content = <>
    <img src={work.image} alt="" decoding="async" />
    <span className="role-work-title">{work.name}<span aria-hidden="true"> ↗</span></span>
    <small>{work.detail}</small>
  </>;
  return work.to
    ? <Link className="role-work-card" to={work.to}>{content}</Link>
    : <a className="role-work-card" href={work.href}>{content}</a>;
}

export default function HomeRolePreview({ role, onClose }) {
  const dialogRef = useRef(null);
  const content = HOME_ROLES[role];
  useEffect(() => {
    const dialog = dialogRef.current;
    if (content && dialog && !dialog.open) dialog.showModal();
    else if (!content && dialog?.open) dialog.close();
  }, [content]);

  return <dialog className="home-role-preview" ref={dialogRef} aria-labelledby="home-role-preview-title"
    onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => {
      if (event.target === dialogRef.current) onClose();
    }}>
    {content && <div className="role-preview-body">
      <header className="role-preview-header">
        <span className="role-preview-kicker">[ {role} ]</span>
        <button type="button" className="role-preview-close" aria-label="Close role preview" onClick={onClose}>×</button>
      </header>
      <h2 id="home-role-preview-title">{content.headline}</h2>
      <p className="role-preview-copy">{content.copy}</p>
      <div className="role-work-grid" data-count={content.work.length}>
        {content.work.map(work => <WorkCard work={work} key={work.name} />)}
      </div>
      <footer className="role-preview-actions">
        <Link className="role-preview-cta" to={content.to}>{content.cta} <span aria-hidden="true">→</span></Link>
        {content.extra && <a className="role-preview-secondary" href={content.extra.href}>{content.extra.label}</a>}
        <button type="button" className="role-preview-secondary" onClick={onClose}>Try another role</button>
      </footer>
    </div>}
  </dialog>;
}
