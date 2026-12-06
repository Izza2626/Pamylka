
import { ArrowRight, ArrowUpRight, Crosshair } from "lucide-react";
import { Link } from "react-router-dom";

import "./ServicesHero.css";

const serviceHighlights = [
  "Rebar Detailing",
  "BBS & Estimation",
  "BIM Solutions",
];

function ServicesHero() {
  return (
    <section className="services-hero">

      {/* BACKGROUND */}

      <div className="services-hero__background" aria-hidden="true">
        <div className="services-hero__grid" />
        <div className="services-hero__glow" />
        <div className="services-hero__overlay" />
      </div>

      <div className="services-hero__container">

        {/* LEFT CONTENT */}

        <div className="services-hero__content">

          <div className="services-hero__eyebrow">
            <Crosshair size={14} />
            <span>OUR ENGINEERING SERVICES</span>
          </div>

          <h1 className="services-hero__title">
            Engineering
            <span> precision.</span>
            Built for
            <span> construction.</span>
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

        {/* RIGHT INFOGRAPHIC */}

        <div className="services-hero__visual">

          <div className="services-hero__infographic">

            {/* INFO HEADER */}

            <div className="services-hero__info-header">
              <div>
                <span>STRUCTURAL ENGINEERING</span>
                <strong>Precision in every detail</strong>
              </div>

              <span className="services-hero__info-index">
                01 / 03
              </span>
            </div>

            {/* TECHNICAL ILLUSTRATION */}

            <div className="services-hero__diagram">

              <div className="services-hero__diagram-grid" />

              <span className="services-hero__annotation services-hero__annotation--top">
                SECTION A — A
              </span>

              <span className="services-hero__annotation services-hero__annotation--side">
                REINFORCEMENT DETAIL
              </span>

              <div
                className="services-hero__structure"
                role="img"
                aria-label="Illustrative reinforced structural frame drawing"
              >
                <div className="services-hero__structure-frame" />

                <div className="services-hero__structure-side services-hero__structure-side--left" />

                <div className="services-hero__structure-side services-hero__structure-side--right" />

                <div className="services-hero__structure-verticals">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>

                <div className="services-hero__structure-horizontals">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>

                <div className="services-hero__structure-base" />
              </div>

              <span className="services-hero__diagram-label">
                STRUCTURAL DETAILING
              </span>

              <span className="services-hero__diagram-marker" />

            </div>

            {/* THREE SERVICE HIGHLIGHTS */}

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

      </div>

    </section>
  );
}

export default ServicesHero;
