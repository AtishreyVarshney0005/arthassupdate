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
            <div key={s.title} className="serviceBox" data-reveal="up" data-reveal-order={index}>
              <a href={resolveSiteHref(s.href)} className="service-icon" aria-label={`Explore ${s.title}`}>
                <span><Icon name={s.icon} size={24} /></span>
              </a>
              <div className="service-content">
                <a href={resolveSiteHref(s.href)}>
                  <h3 className="service-box-heading">{s.title}</h3>
                  <p className="description">{s.text}</p>
                </a>
                <a
                  href={resolveSiteHref(s.href)}
                  className="read-more"
                  aria-label={`Read more about ${s.title}`}
                  title="Read More"
                >
                  <Icon name="plus" size={16} />
                </a>
              </div>
            </div>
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
