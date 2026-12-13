
import {
  ArrowDownRight,
  ArrowUpRight,
  DraftingCompass,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./ContactHero.css";

function ContactHero() {
  return (
    <section className="contact-hero">

      {/* Background — Matching About Hero */}

      <div className="contact-hero__background" aria-hidden="true">
        <div className="contact-hero__background-glow" />

        <div className="contact-hero__grid" />

        <div className="contact-hero__technical-lines">
          <span className="contact-hero__technical-line contact-hero__technical-line--one" />
          <span className="contact-hero__technical-line contact-hero__technical-line--two" />
          <span className="contact-hero__technical-line contact-hero__technical-line--three" />
          <span className="contact-hero__technical-line contact-hero__technical-line--four" />
        </div>
      </div>

      <div className="contact-hero__overlay" aria-hidden="true" />

      <div className="contact-hero__container">

        {/* Left Content */}

        <div className="contact-hero__content">

          <span className="contact-hero__eyebrow">
            <span className="contact-hero__eyebrow-line" />
            CONTACT PAMYLKA
          </span>

          <h1>
            Let's Build Something
            <span>Precise Together.</span>
          </h1>

          <p className="contact-hero__description">
            Have a project in mind? Connect with our team to discuss
            your rebar detailing, bar bending schedules, and
            engineering documentation requirements.
          </p>

          <div className="contact-hero__actions">

            <a
              href="#contact-form"
              className="contact-hero__button contact-hero__button--primary"
            >
              Discuss Your Project
              <ArrowDownRight size={18} />
            </a>

            <Link
              to="/services"
              className="contact-hero__button contact-hero__button--secondary"
            >
              Explore Services
              <ArrowUpRight size={17} />
            </Link>

          </div>

          <div className="contact-hero__note">
            <span className="contact-hero__note-line" />

            <p>
              Technical precision. Clear communication. Reliable support.
            </p>
          </div>

        </div>

        {/* Right Image Grid */}

        <div className="contact-hero__visual">

          {/* Main Image */}

          <div className="contact-hero__image contact-hero__image--main">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=85"
              alt="Large construction and engineering project"
              loading="eager"
              fetchPriority="high"
            />

            <span className="contact-hero__image-tag">
              ENGINEERING EXCELLENCE
            </span>
          </div>

          {/* Top Image */}

          <div className="contact-hero__image contact-hero__image--top">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=85"
              alt="Construction professionals coordinating a project"
              loading="lazy"
            />
          </div>

          {/* Bottom Image */}

          <div className="contact-hero__image contact-hero__image--bottom">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=85"
              alt="Engineering and architectural project drawings"
              loading="lazy"
            />
          </div>

          {/* Image Information Card */}

          <div className="contact-hero__info-card">

            <div className="contact-hero__info-icon">
              <DraftingCompass size={22} strokeWidth={1.6} />
            </div>

            <div className="contact-hero__info-text">
              <strong>Engineering Support</strong>
              <span>Built around your project needs</span>
            </div>

            <span className="contact-hero__info-arrow">
              <ArrowUpRight size={19} />
            </span>

          </div>

        </div>

      </div>

      {/* Bottom Brand Line */}

      <div className="contact-hero__bottom-line" aria-hidden="true" />

    </section>
  );
}

export default ContactHero;
