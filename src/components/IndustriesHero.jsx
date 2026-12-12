import { industries } from "../data/content";

export default function IndustriesHero() {
  return (
    <section className="clients-hero" aria-labelledby="industries-hero-heading">
      <div className="clients-hero-grid" aria-hidden="true" />
      <div className="clients-hero-glow" aria-hidden="true" />
      <svg className="clients-hero-cables" aria-hidden="true" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
        <path d="M-40 120 C 300 200, 520 40, 780 90 S 1200 230, 1480 60" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <path d="M-40 120 C 300 200, 520 40, 780 90 S 1200 230, 1480 60" fill="none" pathLength="1000" className="clients-signal clients-signal-one" stroke="#e9c98e" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M-40 460 C 320 400, 560 540, 820 480 S 1240 380, 1480 450" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <path d="M-40 460 C 320 400, 560 540, 820 480 S 1240 380, 1480 450" fill="none" pathLength="1000" className="clients-signal clients-signal-two" stroke="#e9c98e" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </svg>
      <div className="container clients-hero-inner">
        <div className="clients-hero-copy">
          <span className="clients-hero-eyebrow">
            <span className="live-dot" aria-hidden="true" />
            {industries.heroEyebrow}
          </span>
          <h1 id="industries-hero-heading">
            <em>{industries.heroHeading}</em>
          </h1>
          <p>{industries.heroText}</p>
          <a href="#work" className="clients-hero-button">
            Explore Industries
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
