import { PortfolioHeader } from './PortfolioProjects';
export default function PortfolioAbout() {
  return <main className="portfolio-page">
    <PortfolioHeader title="About Me" description="Computer Science undergraduate at Amrita University." />
    <div className="portfolio-content">
      <article className="portfolio-card portfolio-about">
        <img src="/Assets/samay.png" alt="Sai Samay" width="180" height="180" />
        <div className="portfolio-about-copy">
          <div className="portfolio-about-scroll" role="region" aria-label="About Samay — scroll to read more" tabIndex={0}>
            <section>
              <h2>Hey, hi! I’m Samay.</h2>
              <p>I’m a Computer Science undergraduate at Amrita University. Most people love using apps and websites; I love playing with them, figuring out how they work by building, breaking, and rebuilding them. That’s how I learned, and it’s still how I learn something new.</p>
              <p>I’m curious about what happens behind the screen, from the design people interact with to the logic that makes it all work.</p>
            </section>
            <section>
              <h2>It Starts with a Sketch</h2>
              <p>I build software across full-stack development, backend systems, and applied AI. I like taking an idea from a sketch to something people can actually use, whether that means building a prototype or making the underlying system more reliable.</p>
              <p>For me, the most exciting part is making an idea real, seeing where it falls short, and finding a better way to build it.</p>
            </section>
          </div>
          <div className="portfolio-about-actions">
            <a className="portfolio-button" href="/Assets/Samay.pdf">View résumé<span aria-hidden="true">→</span></a>
            <span className="portfolio-about-scroll-hint" aria-hidden="true">Scroll to read ↓</span>
          </div>
        </div>
      </article>
    </div>
  </main>;
}
