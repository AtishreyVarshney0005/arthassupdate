import TypewriterHeading from "./TypewriterHeading";
import { faqs } from "../data/content";

export default function FAQ() {
  return (
    <section className="section section-tight" id="faqs">
      <div className="container narrow">
        <div className="title-block" data-reveal="up">
          <span className="bar" />
          <TypewriterHeading className="section-title">{faqs.heading}</TypewriterHeading>
        </div>
        <div className="faq">
          {faqs.items.map((f, i) => (
            <div key={f.q} className="faq-item" data-reveal="up" data-reveal-order={i}>
              <h3 id={`faq-question-${i}`}>{f.q}</h3>
              <p id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-question-${i}`}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
