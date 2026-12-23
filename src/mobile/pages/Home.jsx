import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import HomeRolePreview, { HOME_ROLES } from '../../HomeRolePreview';

const greeting = "Hi! I'm";
const roles = Object.keys(HOME_ROLES);

export default function Home() {
  const [typed, setTyped] = useState('');
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(null);
  const [dragged, setDragged] = useState(null);
  const roleSection = useRef(null);
  const { key } = useLocation();

  useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [key]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(greeting); setReady(true); return;
    }
    let index = 0;
    let timer;
    const step = () => {
      index += 1; setTyped(greeting.slice(0, index));
      if (index < greeting.length) timer = setTimeout(step, greeting[index - 1] === ' ' ? 250 : 100);
      else timer = setTimeout(() => setReady(true), 200);
    };
    timer = setTimeout(step, 180);
    return () => clearTimeout(timer);
  }, []);

  const showRoles = () => roleSection.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  const chooseRole = role => {
    if (Object.hasOwn(HOME_ROLES, role)) { setSelected(role); setDragged(null); }
  };
  const article = /^[aeiou]/i.test(selected || dragged || '') ? 'an' : 'a';

  return <main className="mobile-home">
    <section className="mobile-home-intro mobile-home-screen" aria-label="Introduction">
      <div className="mobile-home-greeting">
        <h2 className="typewriter-animation">{typed}</h2>
        <h1 id="scroll-title" className={ready ? 'hero-title-visible' : ''}>Samay</h1>
        <button type="button" className="mobile-home-scroll-button" onClick={showRoles}>
          <span aria-hidden="true">↓</span> Scroll down
        </button>
      </div>
      <img className={`mobile-home-mascot${ready ? ' is-ready' : ''}`} src="/Assets/wavingDude.gif" width="630" height="844" alt="" />
    </section>
    <section className="mobile-home-roles mobile-home-screen" ref={roleSection} aria-labelledby="mobile-role-greeting">
      <div className="mobile-home-role-content">
        <h2 id="mobile-role-greeting" className="mobile-home-role-greeting">{greeting} {article}</h2>
        <div id="category-drop-zone" className="mobile-home-drop-zone" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); chooseRole(e.dataTransfer.getData('text/plain')); }}>
          <span className={selected ? 'mobile-home-chosen' : 'placeholder-text'}>[{selected || dragged || 'Pick a role'}]</span>
        </div>
        <div className="mobile-home-role-list" role="group" aria-label="Choose a role">
          {roles.map(role => <button key={role} type="button" draggable aria-haspopup="dialog" onClick={() => chooseRole(role)}
            onDragStart={e => { e.dataTransfer.setData('text/plain', role); setDragged(role); }} onDragEnd={() => setDragged(null)}>
            <span aria-hidden="true">[</span>{role}<span aria-hidden="true">]</span>
          </button>)}
        </div>
        <p className="mobile-home-role-hint">Tap a role to see what I’ve made.</p>
      </div>
      <img className="mobile-home-role-mascot" src="/Assets/wavingDude.gif" width="630" height="844" alt="" loading="lazy" />
    </section>
    <HomeRolePreview role={selected} onClose={() => setSelected(null)} />
  </main>;
}
