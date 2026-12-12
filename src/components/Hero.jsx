import { useEffect, useState } from "react";
import Icon from "./Icon";
import { site } from "../data/content";

const heroPhrases = ["ANALYSE", "DESIGN", "CREATE", "PUBLISH"];

const creativeTiles = [
  { image: "/hero-1.webp", smallImage: "/hero-small/hero-1.webp", mobileImage: "/hero-small/hero-1-480.webp" },
  { image: "/hero-2.webp", smallImage: "/hero-small/hero-2.webp", mobileImage: "/hero-small/hero-2-480.webp" },
  { image: "/hero-3.webp", smallImage: "/hero-small/hero-3.webp", mobileImage: "/hero-small/hero-3-480.webp" },
  { image: "/hero-4.webp", smallImage: "/hero-small/hero-4.webp", mobileImage: "/hero-small/hero-4-480.webp" },
  { image: "/hero-5.webp", smallImage: "/hero-small/hero-5.webp", mobileImage: "/hero-small/hero-5-480.webp" },
  { image: "/hero-6.webp", smallImage: "/hero-small/hero-6.webp", mobileImage: "/hero-small/hero-6-480.webp" },
];

const heroServices = [
  "Creative Strategy",
  "Digital Marketing",
  "Web & App Development",
  "Ad Design & Branding",
];

function HeroTypewriterTitle() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedPhrase, setDisplayedPhrase] = useState(heroPhrases[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayedPhrase(heroPhrases[phraseIndex]);
      return undefined;
    }

    const phrase = heroPhrases[phraseIndex];
    const isComplete = displayedPhrase === phrase;
    const isEmpty = displayedPhrase.length === 0;
    const delay = !isDeleting && isComplete ? 1800 : isDeleting ? 100 : 150;

    const timeoutId = window.setTimeout(() => {
      if (isComplete && !isDeleting) {
        setIsDeleting(true);
      } else if (isDeleting && isEmpty) {
        setPhraseIndex((index) => (index + 1) % heroPhrases.length);
        setIsDeleting(false);
      } else {
        setDisplayedPhrase((current) => (
          isDeleting ? current.slice(0, -1) : phrase.slice(0, current.length + 1)
        ));
      }
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [displayedPhrase, isDeleting, phraseIndex]);

  return (
    <h1 className="hero-typewriter-title" aria-label="We analyse, we design, we create, and we publish">
      <span className="hero-typewriter-static" aria-hidden="true">WE </span>
      <span className="hero-typewriter-phrase" aria-hidden="true">{displayedPhrase}</span>
      <span className="hero-typewriter-static" aria-hidden="true"> !</span>
      <span className="hero-typewriter-cursor" aria-hidden="true" />
    </h1>
  );
}

export default function Hero() {
  return (
    <section className="hero hero-creative" id="home">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="pill">Digital Growth Partner <i /> Strategy · Creativity · Performance</span>
          <HeroTypewriterTitle />
          <h2 className="hero-subheading">We Will Be Your Backbone</h2>
          <p>ARTHASS connects strategy, creative production and performance marketing to help educational institutions strengthen their digital presence, communicate their value and attract relevant audiences. We build connected marketing systems around your goals not disconnected activities.</p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={site.primaryCta.href} target="_blank" rel="noopener noreferrer">
              {site.primaryCta.label} <Icon name="arrow" size={16} />
            </a>
            <a className="btn btn-ghost btn-lg" href="#work">
              <span className="play-dot"><Icon name="play" size={12} fill="currentColor" /></span>
              Explore Our Work
            </a>
          </div>
          <div className="hero-art-note"><span /> Strategy, creativity &amp; measurable growth</div>
        </div>
        <div className="hero-creative-wall" aria-hidden="true">
          <span className="hero-wall-glow" />
          {creativeTiles.map((tile, index) => (
            <div
              className={`hero-creative-tile hero-creative-tile-${index + 1}`}
              key={tile.image}
            >
              <img
                src={tile.image}
                srcSet={`${tile.mobileImage} 480w, ${tile.smallImage} 960w, ${tile.image} 1600w`}
                sizes="(max-width: 640px) 38vw, 26vw"
                alt=""
                width="1600"
                height="1000"
                fetchPriority={index === 0 ? "high" : "low"}
                decoding="async"
              />
            </div>
          ))}
          <span className="hero-wall-spark hero-wall-spark-one">✦</span>
          <span className="hero-wall-spark hero-wall-spark-two">✦</span>
        </div>
      </div>
      <div className="container hero-service-wrap">
        <ul className="hero-services" aria-label="Our services">
          {heroServices.map((service) => (
            <li className="hero-service" key={service}>{service}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
