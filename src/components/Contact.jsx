import { useState } from "react";
import TypewriterHeading from "./TypewriterHeading";
import { contactForm, site } from "../data/content";

export default function Contact({ showHero = true }) {
  const [status, setStatus] = useState("idle");

  function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const email = site.contact.email.trim();

    if (!email) {
      setStatus("error");
      return;
    }

    const subject = `Website enquiry from ${String(data.name).trim()}`;
    const body = Object.entries(data)
      .map(([key, value]) => `${key.replaceAll("_", " ")}: ${String(value).trim()}`)
      .join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("draft");
  }

  return (
    <>
      {showHero && (
      <section className="clients-hero" aria-labelledby="contact-hero-heading">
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
              Direct Executive Support
            </span>
            <h1 id="contact-hero-heading">
              Let's Build Your <em>Growth Blueprint</em>
            </h1>
            <p>Schedule your free 30-minute diagnostic session or contact our team directly for immediate assistance.</p>
            <a href="#contact" className="clients-hero-button">
              Start a Conversation
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      )}
      <section className="section" id="contact">
      <div className="container contact">
        <div data-reveal="left">
          <div className="title-block left">
            <span className="bar" />
            <TypewriterHeading className="section-title">{contactForm.heading}</TypewriterHeading>
          </div>
          <p className="sub left">{contactForm.intro}</p>
          <ul className="contact-list">
            <li><strong>Service area:</strong> {site.contact.serviceArea}</li>
            {[site.contact.phone, ...site.contact.additionalPhones].filter(Boolean).map((phone, index) => (
              <li key={phone}>
                <strong>{index === 0 ? "Phone:" : "Also call:"}</strong>{" "}
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
              </li>
            ))}
            {site.contact.email && (
              <li>
                <strong>Email:</strong> <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
            )}
            {site.contact.hours && <li><strong>Hours:</strong> {site.contact.hours}</li>}
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit} data-reveal="right">
          <label>Full name *<input name="name" required /></label>
          <label>Work email or phone number *<input name="email_or_phone" required /></label>
          <label>Organisation / institution name *<input name="organisation" required /></label>
          <div className="two">
            <label>Your role<input name="role" /></label>
            <label>Sector
              <select name="sector" defaultValue={contactForm.sectors[0]}>
                {contactForm.sectors.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>
          <label>City / location *<input name="city" required /></label>
          <label>Tell us briefly about your objective<textarea name="objective" rows="4" /></label>
          <label>Website URL<input name="website" type="url" placeholder="https://" /></label>
          <p className="privacy">{contactForm.privacy}</p>
          <button className="btn btn-primary btn-lg">{contactForm.submit}</button>
          {status === "draft" && <p className="msg info" role="status">{contactForm.draft}</p>}
          {status === "error" && (
            <p className="msg err" role="alert">
              {contactForm.error}
            </p>
          )}
        </form>
      </div>
      </section>
    </>
  );
}
