
import { ArrowRight, Crosshair } from "lucide-react";
import { Link } from "react-router-dom";

import "./AboutHero.css";

function AboutHero() {
  return (
    <section
      className="about-hero"
      aria-labelledby="about-hero-title"
    >
      {/* =====================================================
          BACKGROUND — MATCHING HOME HERO
          ===================================================== */}

      <div className="about-hero__background" aria-hidden="true">
        <div className="about-hero__grid" />

        <div className="about-hero__background-glow" />

        <div className="about-hero__technical-lines">
          <span className="about-technical-line about-technical-line--one" />
          <span className="about-technical-line about-technical-line--two" />
          <span className="about-technical-line about-technical-line--three" />
          <span className="about-technical-line about-technical-line--four" />
        </div>
      </div>

      {/* Dark readability overlay */}
      <div className="about-hero__overlay" aria-hidden="true" />

      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}

      <div className="about-hero__container">

        {/* Left content */}
        <div className="about-hero__content">

          <span className="about-hero__eyebrow">
            <span className="about-hero__eyebrow-line" />
            ABOUT PAMYLKA
          </span>

          <h1 id="about-hero-title">
            Engineering Detailing
            <span>Built on Precision.</span>
          </h1>

          <p className="about-hero__description">
            PAMYLKA Engineering Services provides accurate rebar
            detailing, bar bending schedules, and steel quantity
            estimation to support better construction coordination
            across Dubai and the UAE.
          </p>

          <div className="about-hero__actions">

            <Link
              to="/contact"
              className="about-hero__primary-button"
            >
              Discuss Your Project

              <ArrowRight
                size={17}
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/services"
              className="about-hero__secondary-button"
            >
              Explore Services
            </Link>

          </div>

          <div className="about-hero__bottom">
            <span>DUBAI · UNITED ARAB EMIRATES</span>
            <span className="about-hero__bottom-line" />
            <span>ENGINEERING WITH PRECISION</span>
          </div>

        </div>

        {/* Right image composition */}
        <div
          className="about-hero__visual"
          aria-label="Construction engineering visuals"
        >

          {/* Main image */}
          <div className="about-hero__image about-hero__image--main">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1000&q=85"
              alt="Construction site and structural engineering work"
            />

            <span className="about-hero__image-label">
              STRUCTURAL ENGINEERING
            </span>
          </div>

          {/* Upper right image */}
          <div className="about-hero__image about-hero__image--top">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=85"
              alt="Construction professionals working on site"
            />
          </div>

          {/* Lower image */}
          <div className="about-hero__image about-hero__image--bottom">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=85"
              alt="Architectural and engineering design work"
            />
          </div>

          {/* Information card */}
          <div className="about-hero__info-card">

            <span className="about-hero__info-icon">
              <Crosshair size={19} strokeWidth={1.6} />
            </span>

            <span className="about-hero__info-text">
              <strong>Built on Accuracy</strong>
              <small>Clarity. Coordination. Confidence.</small>
            </span>

          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutHero;
