import Icon from "./Icon";
import TypewriterHeading from "./TypewriterHeading";
import { services } from "../data/content";
import { resolveSiteHref } from "../utils/navigation";

export default function Services({ showContentSections = false }) {
  return (
    <section className="section section-tight" id="services">
      <div className="container">
        <div className="title-block" data-reveal="up">
          <span className="bar" />
          <TypewriterHeading className="section-title">{services.heading}</TypewriterHeading>
          <p className="sub">{services.sub}</p>
        </div>
        <div className="service-box-grid">
          {services.items.map((s, index) => (
            <a
              key={s.title}
              href={resolveSiteHref("/contact/")}
              className="serviceBox"
              aria-label={`Contact us about ${s.title}`}
              data-reveal="up"
              data-reveal-order={index}
            >
              <span className="service-icon" aria-hidden="true">
                <span><Icon name={s.icon} size={24} /></span>
              </span>
              <div className="service-content">
                <h3 className="service-box-heading">{s.title}</h3>
                <p className="description">{s.text}</p>
                <span className="read-more" aria-hidden="true">
                  <Icon name="plus" size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>
        {showContentSections && (
          <div className="service-info-grid">
            {services.contentSections.map((item, index) => (
              <article className="service-info-card" key={item.title} data-reveal="up">
                <span className="service-info-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
