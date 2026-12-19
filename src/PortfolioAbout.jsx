import { PortfolioHeader } from './PortfolioProjects';
export default function PortfolioAbout() {
  return <main className="portfolio-page">
    <PortfolioHeader title="About Me" description="Computer Science undergraduate at Amrita University." />
    <div className="portfolio-content">
      <article className="portfolio-card portfolio-about">
        <img src="/Assets/samay.png" alt="Sai Samay" width="180" height="180" />
        <div>
          <h2>It Starts with a Sketch</h2>
          <p>I build software across full-stack development, backend systems, and applied AI. I like taking an idea from a sketch to something people can actually use, whether that means building a prototype or making the underlying system more reliable.</p>
          <a className="portfolio-button" href="/Assets/Samay.pdf">View résumé<span aria-hidden="true">→</span></a>
        </div>
      </article>
    </div>
  </main>;
}
