import Arrow from '../components/Arrow.jsx';
import { resumeUrl } from '../site.js';

export default function About() {
  return (
    <div className="wrap page about-page">
      <section className="about-grid" aria-labelledby="about-heading">
        <div className="page-intro">
          <h1 id="about-heading">About me</h1>
          <p className="lead">I’m Sai Samay, a computer science undergraduate at Amrita University interested in the systems behind useful software.</p>
          <p>I build REST APIs, backend services, and full-stack applications. I also explore applied AI and machine learning, especially when they can automate repetitive work or help people make decisions from data.</p>
          <p>I learn by building, experimenting with unfamiliar tools, and figuring out how to make the next version simpler to maintain.</p>
          <div className="actions">
            <a className="button button-primary" href={resumeUrl}>View resume <Arrow diagonal /><span className="sr-only"> PDF</span></a>
            <a className="button button-outline" href={resumeUrl} download="Sai-Samay-Resume.pdf">Download PDF</a>
          </div>
        </div>
        <figure className="portrait">
          <img src="/images/sai-samay.webp" alt="Portrait of Sai Samay" width="638" height="850" />
        </figure>
      </section>
      <section className="about-note">
        <h2>It starts with a sketch</h2>
        <p>I sketch ideas early to see what a tool needs to do and where someone might get stuck. Then I build a small version and use what I learn to improve it.</p>
      </section>
    </div>
  );
}
