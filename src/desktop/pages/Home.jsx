import { useEffect, useRef, useState } from 'react';
import HomeRolePreview, { HOME_ROLES } from '../../HomeRolePreview';

const initialText = "Hi! I'm";
const typingSpeed = 100;
const wordDelay = 150;

const categories = Object.keys(HOME_ROLES);

const vowelRegex = /^[aeiouAEIOU]$/;

const Home = () => {
  const [typedText, setTypedText] = useState('');
  const [animationsComplete, setAnimationsComplete] = useState(false);
  const [samayVisible, setSamayVisible] = useState(false);
  const [gifVisible, setGifVisible] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const [dropZoneItem, setDropZoneItem] = useState(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const [keyboardRole, setKeyboardRole] = useState(null);

  const titleRef = useRef(null);

  /* ==================== HERO INTRO SEQUENCE ==================== */

  useEffect(() => {
    let mounted = true;
    let samayTimer;
    let gifTimer;

    const typeText = async () => {
      let currentText = '';

      for (const char of initialText) {
        if (!mounted) return;

        currentText += char;
        setTypedText(currentText);

        const delay =
          char === ' '
            ? typingSpeed + wordDelay
            : typingSpeed;

        await new Promise((resolve) =>
          setTimeout(resolve, delay)
        );
      }

      if (!mounted) return;

      /*
       * Sequence:
       * 1. Hi! I'm finishes
       * 2. Samay appears
       * 3. Waving hand appears
       */
      setAnimationsComplete(true);

      samayTimer = setTimeout(() => {
        if (mounted) {
          setSamayVisible(true);
        }
      }, 50);

      gifTimer = setTimeout(() => {
        if (mounted) {
          setGifVisible(true);
        }
      }, 500);
    };

    const startTimer = setTimeout(() => {
      typeText();
    }, 250);

    return () => {
      mounted = false;
      clearTimeout(startTimer);
      clearTimeout(samayTimer);
      clearTimeout(gifTimer);
    };
  }, []);

  /* ==================== SCROLL ==================== */

  useEffect(() => {
    const handleScroll = () => {
      // Don't let scroll drive opacity until the intro has finished —
      // otherwise an early scroll fights the intro reveal.
      if (!animationsComplete) return;

      const scrollY = window.scrollY;
      const hasScrolled = scrollY > 300;

      setScrolled(hasScrolled);

      /*
       * Fade Samay while scrolling.
       */
      if (titleRef.current) {
        const opacity = 1 - Math.min(scrollY / 200, 1);
        titleRef.current.style.opacity = opacity;
      }

      /*
       * Reset selected role when returning to top.
       */
      if (!hasScrolled) {
        setDropZoneItem(null);
        setKeyboardRole(null);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [animationsComplete]);

  /* ==================== DRAG & DROP ==================== */

  const handleDragStart = (event, role) => {
    event.dataTransfer.setData('text/plain', role);
    setKeyboardRole(null);
    setDraggedItem(role);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();

    const role = event.dataTransfer.getData('text/plain');

    if (!role || !Object.hasOwn(HOME_ROLES, role)) {
      return;
    }

    setDropZoneItem(role);
    setKeyboardRole(null);
    setDraggedItem(null);

  };

  /* ==================== GREETING ==================== */

  const getGreeting = () => {
    /*
     * Initial state:
     * Hi! I'm
     */
    if (!scrolled) {
      return typedText;
    }

    /*
     * Scrolled state:
     * Hi! I'm a
     */
    if (dropZoneItem || draggedItem || keyboardRole) {
      const role = dropZoneItem || draggedItem || keyboardRole;

      const article = vowelRegex.test(role.charAt(0))
        ? ' an'
        : ' a';

      return `${initialText}${article}`;
    }

    return `${initialText} a`;
  };

  return (
    <main>

      {/* ==================== LANDING ==================== */}

      <section className="landing">

        {/*
          ==================== HERO INTRO CONTAINER ====================
          Single fixed, centered flex column. "Hi! I'm" and "Samay" are
          both normal-flow children here, so their order and spacing
          are deterministic — they can never drift apart based on
          scroll position or reload timing.
        */}

        <div className="hero-intro-container">

          <div
            className={`job-role-container ${
              scrolled ? 'has-drop-zone' : ''
            }`}
          >

            <h2 className="typewriter-animation">
              {getGreeting()}
            </h2>

            {/* Drop Zone appears only after scrolling */}

            {scrolled && (
              <div
                id="category-drop-zone"
                className="scrolled"
                role="button"
                tabIndex={0}
                aria-label={keyboardRole ? `Drop ${keyboardRole}` : "Role drop target"}
                onKeyDown={event => {
                  if (keyboardRole && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    setDropZoneItem(keyboardRole);
                    setKeyboardRole(null);
                  }
                }}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >

                {!dropZoneItem && (
                  <span className="placeholder-text">
                    {draggedItem || keyboardRole || '[Drop Here]'}
                  </span>
                )}

                {dropZoneItem && (
                  <span
                    className="draggable-item"
                    draggable="true"
                    onDragStart={(event) =>
                      handleDragStart(event, dropZoneItem)
                    }
                    onDragEnd={() => setDraggedItem(null)}
                  >
                    <span
                      className="bracket"
                      aria-hidden="true"
                    >
                      [
                    </span>

                    {dropZoneItem}

                    <span
                      className="bracket"
                      aria-hidden="true"
                    >
                      ]
                    </span>
                  </span>
                )}

              </div>
            )}

          </div>

          {/* Samay — a normal flex child, right below "Hi! I'm" */}

          <h1
            id="scroll-title"
            ref={titleRef}
            className={samayVisible ? 'hero-title-visible' : ''}
          >
            Samay
          </h1>

        </div>

        {/*
          categorySelect stays a SIBLING of hero-intro-container, not
          nested inside it — hero-intro-container has a CSS transform,
          and nesting a position:fixed element inside a transformed
          ancestor would break its viewport-relative positioning.
        */}

        {scrolled && (
          <div
            className={`categorySelect ${scrolled ? 'scrolled' : ''}`}
            role="group"
            aria-label="Drag a role into the greeting. Keyboard: choose a role, then activate the drop target."
            id="role-instructions"
            onDragOver={handleDragOver}
            onDrop={(event) => {
              event.preventDefault();
              setDropZoneItem(null);
            }}
          >
            {categories.map((role) => {
              return (
                <button
                  key={role}
                  id={role}
                  className="draggable-item"
                  draggable="true" type="button" aria-pressed={keyboardRole === role}
                  onClick={event => { if (event.detail === 0) setKeyboardRole(role); }}
                  onDragStart={(event) =>
                    handleDragStart(event, role)
                  }
                  onDragEnd={() => setDraggedItem(null)}
                  style={{
                    opacity:
                      draggedItem === role ? 0.5 : 1,
                  }}
                >
                  <span
                    className="bracket"
                    aria-hidden="true"
                  >
                    [
                  </span>

                  {role}

                  <span
                    className="bracket"
                    aria-hidden="true"
                  >
                    ]
                  </span>
                </button>
              );
            })}
          </div>
        )}

      </section>

      {/* ==================== WAVING GIF ==================== */}

      <aside
        className={`bottom-gif ${
          gifVisible ? 'hero-gif-visible' : ''
        }`}
        aria-hidden="true"
      >
        <img
          src="/Assets/wavingDude.gif"
          alt="Waving Dude"
          width="630"
          height="844"
        />
      </aside>

      {/* ==================== SCROLL INDICATOR ==================== */}

      <div
        className="scroll-down-text wave-text"
        style={{
          opacity:
            animationsComplete && !scrolled
              ? 1
              : 0,
          transition: 'opacity 0.7s',
        }}
      >
        <span
          className="arrow-icon"
          aria-hidden="true"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 5v14m0 0l-6-6m6 6l6-6"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <span>S</span>
        <span>c</span>
        <span>r</span>
        <span>o</span>
        <span>l</span>
        <span>l</span>

        <span className="scroll-space" />

        <span>D</span>
        <span>o</span>
        <span>w</span>
        <span>n</span>
      </div>

      <HomeRolePreview role={dropZoneItem} onClose={() => setDropZoneItem(null)} />
      <section className="temp-section"></section>

    </main>
  );
};

export default Home;