import { useState } from "react";
import TypewriterHeading from "./TypewriterHeading";
import Icon from "./Icon";
import { faqs } from "../data/content";

export default function FAQ() {
  const [openItems, setOpenItems] = useState(() => faqs.items.map((_, i) => i === 0));

  return (
    <section className="section section-tight" id="faqs">
      <div className="container narrow">
        <div className="title-block" data-reveal="up">
          <span className="bar" />
          <TypewriterHeading className="section-title">{faqs.heading}</TypewriterHeading>
        </div>
        <div className="faq">
          {faqs.items.map((f, i) => (
            <div
              key={f.q}
              className={`faq-item${openItems[i] ? " open" : ""}`}
            >
              <h3>
                <button
                  type="button"
                  id={`faq-question-${i}`}
                  aria-expanded={openItems[i]}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => {
                    setOpenItems((current) =>
                      current.map((isOpen, index) => (index === i ? !isOpen : isOpen))
                    );
                  }}
                >
                  <span>{f.q}</span>
                  <Icon name="plus" size={18} />
                </button>
              </h3>
              <div
                className="faq-answer"
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                aria-hidden={!openItems[i]}
              >
                <div className="faq-answer-inner">
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
