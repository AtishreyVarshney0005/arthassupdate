import Icon from "./Icon";
import TypewriterHeading from "./TypewriterHeading";
import { approach } from "../data/content";

export default function Approach() {
  return (
    <section className="section" id="approach">
      <div className="container">
        <p className="eyebrow" data-reveal="up">{approach.eyebrow}</p>
        <TypewriterHeading className="section-title big">{approach.heading}</TypewriterHeading>
        <div className="grid grid-3">
          {approach.items.map((it, index) => (
            <article key={it.title} className={`card card-lg tone-${it.tone}`} data-reveal="up" data-reveal-order={index}>
              <span className={`icon-box lg ${it.tone}`}><Icon name={it.icon} size={26} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
        <div className="purpose-block">
          <div className="purpose-heading" data-reveal="up">
            <img className="purpose-logo" src="/tablogo.jpeg" alt="ARTHASS" />
            <p>{approach.visionMissionEyebrow}</p>
          </div>
          <div className="purpose-grid">
            {[approach.vision, approach.mission].map((item, index) => (
              <article
                key={item.title}
                className="purpose-card"
                data-reveal="up"
                data-reveal-order={index}
              >
                <span className="purpose-icon"><Icon name={item.icon} size={26} /></span>
                <div>
                  <span className="purpose-number">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
