import { aboutIntro } from "../data/content";
import ideaImage from "../../idea.png";

export default function AgencyIntro() {
  return (
    <section className="section section-tight agency-intro-section" id="about-intro">
      <div className="container">
        <div className="agency-intro-feature" data-reveal="left">
          <div className="agency-intro-copy">
            <span className="agency-intro-kicker">ARTHASS · STRATEGY · CREATIVITY · PERFORMANCE</span>
            <h2>{aboutIntro.heading}</h2>
            <p>{aboutIntro.text}</p>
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
