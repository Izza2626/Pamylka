
import {
  ArrowRight,
  ArrowUpRight,
  Crosshair,
  DraftingCompass,
  FileSpreadsheet,
  Boxes,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./ServicesHero.css";

const serviceHighlights = [
  "Rebar Detailing",
  "BBS & Estimation",
  "BIM Solutions",
];

const MAIN_IMAGE =
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=85";

const SECONDARY_IMAGE =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&q=85";

function ServicesHero() {
  return (
    <section className="services-hero">

      {/* BACKGROUND — MATCHES HOME HERO */}

      <div className="services-hero__background" aria-hidden="true">
        <div className="services-hero__grid" />
        <div className="services-hero__background-glow" />

        <div className="services-hero__technical-lines">
          <span className="services-hero__line services-hero__line--one" />
          <span className="services-hero__line services-hero__line--two" />
          <span className="services-hero__line services-hero__line--three" />
          <span className="services-hero__line services-hero__line--four" />
        </div>
      </div>

      <div className="services-hero__overlay" aria-hidden="true" />

      <div className="container services-hero__container">

        {/* LEFT CONTENT */}

        <div className="services-hero__content">

          <div className="services-hero__eyebrow">
            <span className="services-hero__eyebrow-line" />
            <Crosshair size={14} />
            <span>OUR ENGINEERING SERVICES</span>
          </div>

          <h1 className="services-hero__title">
            Engineering
            <span>precision.</span>
            Built for
            <span>construction.</span>
          </h1>

          <p className="services-hero__description">
            Practical detailing solutions that bring accuracy
            and clarity to every stage of your construction project.
          </p>

          <div className="services-hero__actions">

            <Link
              to="/contact"
              className="services-hero__button services-hero__button--primary"
            >
              Discuss Your Project
              <ArrowUpRight size={17} />
            </Link>

            <a
              href="#service-list"
              className="services-hero__button services-hero__button--outline"
            >
              Explore Services
              <ArrowRight size={16} />
            </a>

          </div>

        </div>

        {/* RIGHT IMAGE COLLAGE */}

        <div className="services-hero__visual" aria-label="Construction and engineering project imagery">

          {/* Decorative orbit */}

          <div className="services-hero__orbit">
            <span />
          </div>

          <div className="services-hero__orbit services-hero__orbit--secondary" />

          <div className="services-hero__visual-glow" />

          {/* Main image */}

          <div className="services-hero__main-image">

            <img
              src={MAIN_IMAGE}
              alt="Modern construction site with structural building work"
              loading="lazy"
            />

            <div className="services-hero__image-overlay" />

            <div className="services-hero__image-caption">
              <span />
              ENGINEERING & CONSTRUCTION
            </div>

          </div>

          {/* Secondary image */}

          <div className="services-hero__secondary-image">
            <img
              src={SECONDARY_IMAGE}
              alt="Architectural building design and construction"
              loading="lazy"
            />

            <div className="services-hero__secondary-label">
              PROJECT DETAILING
            </div>
          </div>


          {/* Service highlights */}

          <div className="services-hero__highlights">
            {serviceHighlights.map((service, index) => (
              <div
                className="services-hero__highlight"
                key={service}
              >
                <span>0{index + 1}</span>
                <strong>{service}</strong>
              </div>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}

export default ServicesHero;
