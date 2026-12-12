import TypewriterHeading from "./TypewriterHeading";
import { resources } from "../data/content";

export default function Resources() {
  return (
    <>
      <section className="clients-hero" aria-labelledby="resources-hero-heading">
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
              Knowledge &amp; Insights
            </span>
            <h1 id="resources-hero-heading">
              Knowledge That <em>Inspires Growth</em>
            </h1>
            <p>{resources.intro}</p>
            <a href="#resources" className="clients-hero-button">
              Explore Resources
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section className="section section-tight resources-section" id="resources">
      <div className="container">
        <div className="title-block" data-reveal="up">
          <span className="bar" />
          <TypewriterHeading className="section-title">{resources.heading}</TypewriterHeading>
          <h3 className="resources-subheading">{resources.subheading}</h3>
          <p className="sub">{resources.intro}</p>
        </div>
        <div className="resources-grid">
          {resources.topics.map((topic, index) => (
            <article className="resources-card" key={topic.title} data-reveal="up" data-reveal-order={index}>
              <span className="resources-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
        <div className="resources-closing" data-reveal="up">
          <h3>{resources.closingHeading}</h3>
          <p>{resources.closingText}</p>
          <strong>{resources.signature}</strong>
        </div>
      </div>
      </section>
    </>
  );
}
