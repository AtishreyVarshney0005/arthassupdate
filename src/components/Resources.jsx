import TypewriterHeading from "./TypewriterHeading";
import { resources } from "../data/content";

export default function Resources() {
  return (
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
  );
}
