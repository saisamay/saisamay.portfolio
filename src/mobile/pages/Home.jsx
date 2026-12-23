import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import HomeRolePreview, { HOME_ROLES } from '../../HomeRolePreview';

const greeting = "Hi! I'm";
const roles = Object.keys(HOME_ROLES);

export default function Home() {
  const [typed, setTyped] = useState('');
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(null);
  const [dragged, setDragged] = useState(null);
  const [ghost, setGhost] = useState(null);
  const [overTarget, setOverTarget] = useState(false);
  const [keyboardRole, setKeyboardRole] = useState(null);
  const [rolesVisible, setRolesVisible] = useState(false);
  const journeyRef = useRef(null);
  const stageRef = useRef(null);
  const dropRef = useRef(null);
  const gesture = useRef(null);
  const { key } = useLocation();

  useLayoutEffect(() => { setRolesVisible(false); window.scrollTo({ top: 0, behavior: 'instant' }); }, [key]);

  useEffect(() => {
    const syncStage = () => {
      const journey = journeyRef.current;
      const stage = stageRef.current;
      if (!journey || !stage) return;
      const travel = Math.max(1, journey.offsetHeight - stage.offsetHeight);
      const progress = (64 - journey.getBoundingClientRect().top) / travel;
      setRolesVisible(progress >= 0.32);
    };
    syncStage();
    window.addEventListener('scroll', syncStage, { passive: true });
    window.addEventListener('resize', syncStage);
    return () => { window.removeEventListener('scroll', syncStage); window.removeEventListener('resize', syncStage); };
  }, []);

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

  const showRoles = () => {
    const journey = journeyRef.current;
    const stage = stageRef.current;
    if (!journey || !stage) return;
    const start = window.scrollY + journey.getBoundingClientRect().top - 64;
    window.scrollTo({ top: start + Math.max(1, journey.offsetHeight - stage.offsetHeight) * 0.7, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  const clearDrag = () => { gesture.current = null; setDragged(null); setGhost(null); setOverTarget(false); };
  const chooseRole = role => {
    if (Object.hasOwn(HOME_ROLES, role)) { setSelected(role); setKeyboardRole(null); clearDrag(); }
  };
  const isOverDrop = (x, y) => {
    const rect = dropRef.current?.getBoundingClientRect();
    return !!rect && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  };
  const startDrag = (event, role) => {
    if (!event.isPrimary || event.button !== 0) return;
    setKeyboardRole(null);
    gesture.current = { role, id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = event => {
    const current = gesture.current;
    if (!current || current.id !== event.pointerId) return;
    if (!current.moved && Math.hypot(event.clientX - current.x, event.clientY - current.y) < 8) return;
    current.moved = true;
    setDragged(current.role);
    setGhost({ x: event.clientX, y: event.clientY });
    setOverTarget(isOverDrop(event.clientX, event.clientY));
  };
  const finishDrag = event => {
    const current = gesture.current;
    if (!current || current.id !== event.pointerId) return;
    if (current.moved && isOverDrop(event.clientX, event.clientY)) chooseRole(current.role);
    else clearDrag();
  };
  const article = /^[aeiou]/i.test(selected || dragged || keyboardRole || '') ? 'an' : 'a';

  return <main className="mobile-home">
    <section className="mobile-home-journey" ref={journeyRef}>
      <div className="mobile-home-stage" ref={stageRef} data-roles={rolesVisible}>
        <div className="mobile-home-stage-content">
      {!rolesVisible ? <div className="mobile-home-greeting" key="intro" aria-label="Introduction">
        <h2 className="typewriter-animation">{typed}</h2>
        <h1 id="scroll-title" className={ready ? 'hero-title-visible' : ''}>Samay</h1>
        <button type="button" className="mobile-home-scroll-button" onClick={showRoles}>
          <span aria-hidden="true">↓</span> Scroll down
        </button>
      </div> : <div className="mobile-home-role-content" key="roles">
        <h2 id="mobile-role-greeting" className="mobile-home-role-greeting">{greeting} {article}</h2>
        <button ref={dropRef} type="button" id="category-drop-zone" className="mobile-home-drop-zone" data-over={overTarget}
          aria-label={keyboardRole ? 'Drop ' + keyboardRole : 'Role drop target'} onClick={() => { if (keyboardRole) chooseRole(keyboardRole); }}>
          <span className={selected || overTarget ? 'mobile-home-chosen' : 'placeholder-text'}>[{selected || dragged || keyboardRole || 'Drop Here'}]</span>
        </button>
        <div className="mobile-home-role-list" role="group" aria-label="Drag a role into the greeting" aria-describedby="mobile-role-hint">
          {roles.map(role => <button key={role} type="button" draggable={false} data-dragged={dragged === role} aria-pressed={keyboardRole === role}
            onPointerDown={event => startDrag(event, role)} onPointerMove={moveDrag} onPointerUp={finishDrag}
            onPointerCancel={clearDrag} onLostPointerCapture={() => { if (gesture.current) clearDrag(); }}
            onClick={event => { if (event.detail === 0) setKeyboardRole(role); }}>
            <span aria-hidden="true">[</span>{role}<span aria-hidden="true">]</span>
          </button>)}
        </div>
        <p id="mobile-role-hint" className="mobile-home-role-hint">{keyboardRole ? 'Select Drop to explore ' + keyboardRole + '.' : 'Drag a role into the greeting to explore.'}</p>
      </div>}
        </div>
        <img className={`mobile-home-mascot${ready ? ' is-ready' : ''}`} src="/Assets/wavingDude.gif" width="630" height="844" alt="" />
      </div>
    </section>
    {ghost && dragged && createPortal(<span className="mobile-role-drag-ghost" style={{ left: ghost.x, top: ghost.y }} aria-hidden="true">[{dragged}]</span>, document.body)}
    <HomeRolePreview role={selected} onClose={() => setSelected(null)} />
  </main>;
}
