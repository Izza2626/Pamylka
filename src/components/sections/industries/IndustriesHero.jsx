
import { ArrowRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

import "./IndustriesHero.css";

function IndustriesHero() {
  return (
    <section
      className="industries-hero"
      aria-labelledby="industries-hero-title"
    >
      {/* =====================================================
          BACKGROUND — MATCHING ABOUT / HOME HERO
          ===================================================== */}

      <div className="industries-hero__background" aria-hidden="true">
        <div className="industries-hero__grid" />

        <div className="industries-hero__background-glow" />

        <div className="industries-hero__technical-lines">
          <span className="industries-technical-line industries-technical-line--one" />
          <span className="industries-technical-line industries-technical-line--two" />
          <span className="industries-technical-line industries-technical-line--three" />
          <span className="industries-technical-line industries-technical-line--four" />
        </div>
      </div>

      {/* Dark readability overlay */}
      <div className="industries-hero__overlay" aria-hidden="true" />

      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}

      <div className="industries-hero__container">

        {/* LEFT CONTENT */}
        <div className="industries-hero__content">

          <span className="industries-hero__eyebrow">
            <span className="industries-hero__eyebrow-line" />
            INDUSTRIES WE SUPPORT
          </span>

          <h1 id="industries-hero-title">
            Engineering Expertise
            <span>Across Industries.</span>
          </h1>

          <p className="industries-hero__description">
            Delivering reliable rebar detailing, reinforcement
            drawings and engineering support for contractors,
            structural consultants and rebar fabricators.
          </p>

          <div className="industries-hero__actions">

            <Link
              to="/industries#industries-we-serve"
              className="industries-hero__primary-button"
            >
              Explore Industries

              <ArrowRight
                size={17}
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/contact"
              className="industries-hero__secondary-button"
            >
              Discuss Your Project
            </Link>

          </div>

          {/* BOTTOM INFORMATION */}
          <div className="industries-hero__bottom">
            <span>DUBAI · UNITED ARAB EMIRATES</span>
            <span className="industries-hero__bottom-line" />
            <span>SUPPORTING EVERY PROJECT</span>
          </div>

        </div>

        {/* =====================================================
            RIGHT IMAGE COLLAGE
            ===================================================== */}

        <div
          className="industries-hero__visual"
          aria-label="Industries and construction engineering visuals"
        >

          {/* Main image */}
          <div className="industries-hero__image industries-hero__image--main">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1000&q=85"
              alt="Large-scale building construction and structural work"
              fetchPriority="high"
            />

            <span className="industries-hero__image-label">
              INDUSTRY APPLICATIONS
            </span>
          </div>

          {/* Upper right image */}
          <div className="industries-hero__image industries-hero__image--top">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=85"
              alt="Construction professionals working on an engineering project"
              loading="lazy"
            />
          </div>

          {/* Lower image */}
          <div className="industries-hero__image industries-hero__image--bottom">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=85"
              alt="Architectural and structural engineering drawings"
              loading="lazy"
            />
          </div>

          {/* INFORMATION CARD */}
          <div className="industries-hero__info-card">

            <span className="industries-hero__info-icon">
              <Building2 size={19} strokeWidth={1.6} />
            </span>

            <span className="industries-hero__info-text">
              <strong>Supporting Every Project</strong>
              <small>Precision. Coordination. Reliability.</small>
            </span>

          </div>

        </div>
      </div>
    </section>
  );
}

export default IndustriesHero;
