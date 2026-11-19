import Arrow from '../components/Arrow.jsx';
import { Link } from 'react-router-dom';

export function Projects() {
  return (
    <div className="wrap page work-page">
      <header className="page-intro">
        <h1>Projects</h1>
        <p className="lead">Software engineering projects across backend development, full-stack applications, and applied AI.</p>
      </header>
      <section className="work-note" aria-labelledby="projects-note">
        <h2 id="projects-note">Case studies in progress</h2>
        <p>Project write-ups and live demos will be added here. You can find my public repositories on GitHub in the meantime.</p>
        <a className="button button-primary" href="https://github.com/saisamay?tab=repositories">Browse GitHub <Arrow diagonal /></a>
      </section>
      <Link className="text-link" to="/publications">Explore publications <Arrow /></Link>
    </div>
  );
}

export function Publications() {
  return (
    <div className="wrap page work-page">
      <header className="page-intro">
        <h1>Publications</h1>
        <p className="lead">Research papers and technical writing by Sai Samay.</p>
      </header>
      <section className="work-note" aria-labelledby="publications-note">
        <h2 id="publications-note">No publications listed yet</h2>
        <p>For questions about my work or research interests, get in touch.</p>
        <Link className="button button-primary" to="/contact">Get in touch <Arrow /></Link>
      </section>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="wrap page work-page">
      <header className="page-intro">
        <h1>Page not found</h1>
        <p className="lead">This page may have moved. Use the menu or return to the homepage.</p>
      </header>
      <Link className="button button-primary" to="/">Back to home</Link>
    </div>
  );
}
