import { aboutIntro } from "../data/content";
import ideaImage from "../../idea.webp";

export default function AgencyIntro({ content = aboutIntro }) {
  return (
    <section className="section section-tight agency-intro-section" id="about-intro">
      <div className="container">
        <div className="agency-intro-feature" data-reveal="left">
          <div className="agency-intro-copy">
            <span className="agency-intro-kicker">ARTHASS · STRATEGY · CREATIVITY · PERFORMANCE</span>
            <h2>{content.heading}</h2>
            <p>{content.text}</p>
            {content.slogan && <p className="agency-intro-slogan"><strong>{content.slogan}</strong></p>}
            {content.closing && <p>{content.closing}</p>}
          </div>
          <img
            className="agency-intro-image"
            src={ideaImage}
            alt="Creative idea illustration with a character holding pencils"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
