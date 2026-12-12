import TypewriterHeading from "./TypewriterHeading";

import clientLogo1 from "../../Logo/optimized/1.webp";
import clientLogo2 from "../../Logo/optimized/2.webp";
import clientLogo3 from "../../Logo/optimized/3.webp";
import clientLogo4 from "../../Logo/optimized/4.webp";
import clientLogo5 from "../../Logo/optimized/5.webp";
import clientLogo6 from "../../Logo/optimized/6.webp";
import clientLogo7 from "../../Logo/optimized/7.webp";
import clientLogo10 from "../../Logo/optimized/10.webp";
import clientLogo11 from "../../Logo/optimized/11.webp";
import clientLogo12 from "../../Logo/optimized/12.webp";
import clientLogo21 from "../../Logo/optimized/21.webp";
import clientLogo22 from "../../Logo/optimized/22.webp";
import clientLogo23 from "../../Logo/optimized/23.webp";
import clientLogo24 from "../../Logo/optimized/24.webp";
import clientLogo25 from "../../Logo/optimized/25.webp";
import clientLogo51 from "../../Logo/optimized/51.webp";
import clientLogo52 from "../../Logo/optimized/52.webp";
import clientLogo53 from "../../Logo/optimized/53.webp";
import clientLogo101 from "../../Logo/optimized/101.webp";
import clientLogo102 from "../../Logo/optimized/102.webp";
import clientLogo103 from "../../Logo/optimized/103.webp";
import clientLogo104 from "../../Logo/optimized/104.webp";
import clientLogo105 from "../../Logo/optimized/105.webp";
import clientLogo106 from "../../Logo/optimized/106.webp";
import clientLogo107 from "../../Logo/optimized/107.webp";

const clientLogos = [
  clientLogo1,
  clientLogo2,
  clientLogo3,
  clientLogo4,
  clientLogo5,
  clientLogo6,
  clientLogo7,
  clientLogo10,
  clientLogo11,
  clientLogo12,
  clientLogo21,
  clientLogo22,
  clientLogo23,
  clientLogo24,
  clientLogo25,
  clientLogo51,
  clientLogo52,
  clientLogo53,
  clientLogo101,
  clientLogo102,
  clientLogo103,
  clientLogo104,
  clientLogo105,
  clientLogo106,
  clientLogo107,
];

export default function ClientTrust({ showHero = true }) {
  const logoRows = [
    clientLogos.slice(0, 8),
    clientLogos.slice(8, 16),
    clientLogos.slice(16, 25),
  ];

  return (
    <>
      {showHero && (
      <section className="clients-hero" aria-labelledby="clients-hero-heading">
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
            <span className="clients-hero-eyebrow"><span className="live-dot" aria-hidden="true" />Proven Track Record</span>
            <h1 id="clients-hero-heading"><em>Featured Client Success Stories</em></h1>
            <p>Explore real-world case studies of enterprises transformed by ARTHASS's web engineering, SEO, and paid performance campaigns.</p>
            <a href="#client-list" className="clients-hero-button">
              Our Clients
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      )}
      <section className="client-trust" id="client-list">
      <div className="container">
        <div className="client-heading" data-reveal="up">
          <p className="eyebrow">Trusted partnerships</p>
          <TypewriterHeading className="section-title">Our Diverse Clientele</TypewriterHeading>
        </div>
        <div className="client-logo-marquee" aria-label="Client logos">
          {logoRows.map((row, rowIndex) => (
            <div
              className={`client-logo-track-row client-logo-track-row-${rowIndex + 1}`}
              key={`row-${rowIndex}`}
            >
              <ul className="client-logo-track">
                {[...row, ...row].map((logo, index) => (
                  <li
                    className="client-logo"
                    key={`${rowIndex}-${logo}-${index}`}
                    aria-hidden={index >= row.length ? "true" : undefined}
                  >
                    <img
                      src={logo}
                      alt={index >= row.length ? "" : `Client ${rowIndex * 8 + index + 1}`}
                      width="300"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      </section>
    </>
  );
}
