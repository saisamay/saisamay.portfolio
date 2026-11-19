import Arrow from '../components/Arrow.jsx';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="wrap">
      <section className="hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" /> Hi, I’m</p>
          <h1 id="home-heading">Sai Samay<span>.</span></h1>
          <p className="hero-role">Software Developer</p>
          <p className="hero-intro">
            Computer science undergraduate at Amrita University. I build software across backend systems, full-stack development, and applied AI.
          </p>
          <div className="actions">
            <Link className="button button-primary" to="/projects">View projects <Arrow /></Link>
            <Link className="button button-outline" to="/contact">Get in touch</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-sun"></div>
          <picture>
            <source media="(prefers-reduced-motion: no-preference)" srcSet="/images/mascot-wave.gif" />
            <img src="/images/mascot.webp" alt="" width="654" height="600" fetchPriority="high" />
          </picture>
          <span className="art-spark art-spark-top">✦</span>
          <span className="art-spark art-spark-bottom">✦</span>
        </div>
      </section>
      <section className="home-links" aria-label="Explore the portfolio">
        <Link className="feature-link" to="/about">
          <div><h2>About me</h2><p>My background and what I like to build.</p></div>
          <Arrow diagonal />
        </Link>
        <Link className="feature-link" to="/publications">
          <div><h2>Publications</h2><p>Research and technical writing.</p></div>
          <Arrow diagonal />
        </Link>
      </section>
    </div>
  );
}
