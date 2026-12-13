
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* =========================================
          BACKGROUND — MATCHING ABOUT HERO
      ========================================= */}

      <div className="footer__background" aria-hidden="true">
        <div className="footer__grid" />

        <div className="footer__background-glow" />

        <div className="footer__technical-lines">
          <span className="footer__technical-line footer__technical-line--one" />
          <span className="footer__technical-line footer__technical-line--two" />
          <span className="footer__technical-line footer__technical-line--three" />
          <span className="footer__technical-line footer__technical-line--four" />
        </div>
      </div>

      <div className="footer__overlay" aria-hidden="true" />

      {/* =========================================
          MAIN FOOTER CONTENT
      ========================================= */}

      <div className="footer__main">
        <div className="footer__container">

          {/* Company Information */}

          <div className="footer__company">

            <Link to="/" className="footer__brand">
              <img
                src="/images/brand/pamylka-logo-horizontal-white.svg"
                alt="PAMYLKA Engineering Services"
                className="footer__logo"
              />
            </Link>

            <p className="footer__description">
              PAMYLKA Engineering Services delivers accurate
              reinforcement detailing, bar bending schedules,
              and engineering solutions that support efficient
              construction coordination.
            </p>

            <Link to="/contact" className="footer__cta">
              Let's Discuss Your Project
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

          </div>

          {/* Company Links */}

          <div className="footer__column">

            <h3 className="footer__heading">
              Company
            </h3>

            <div className="footer__links">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/services">Services</Link>
              {/* <Link to="/projects">Projects</Link> */}
              <Link to="/industries">Industries</Link>
              <Link to="/contact">Contact</Link>
            </div>

          </div>

          {/* Services Links */}

          <div className="footer__column">

            <h3 className="footer__heading">
              Our Services
            </h3>

            <div className="footer__links">
              <Link to="/services/rebar-detailing">
                Rebar Detailing
              </Link>

              <Link to="/services/bar-bending-schedule">
                Bar Bending Schedule
              </Link>

              <Link to="/services/rebar-estimation">
                Rebar Estimation
              </Link>

              <Link to="/services/ga-drawings">
                GA Drawings
              </Link>

              <Link to="/services/bim-integrated-detailing">
                BIM-Integrated Detailing
              </Link>

              <Link to="/services/site-support">
                Site Support
              </Link>
            </div>

          </div>

          {/* Contact Information */}

          <div className="footer__column">

            <h3 className="footer__heading">
              Get in Touch
            </h3>

            <div className="footer__contact-list">

              <a
                href="mailto:info@pamylka.com"
                className="footer__contact-item"
              >
                <Mail size={17} aria-hidden="true" />
                <span>info@pamylka.com</span>
              </a>

              <a
                href="tel:+971000000000"
                className="footer__contact-item"
              >
                <Phone size={17} aria-hidden="true" />
                <span>+971 XX XXX XXXX</span>
              </a>

              <div className="footer__contact-item">
                <MapPin size={17} aria-hidden="true" />
                <span>Dubai, United Arab Emirates</span>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* =========================================
          BOTTOM FOOTER
      ========================================= */}

      <div className="footer__bottom">
        <div className="footer__bottom-container">

          <p className="footer__copyright">
            © {new Date().getFullYear()} PAMYLKA Engineering Services.
            All rights reserved.
          </p>

          <div className="footer__legal">
            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <Link to="/terms">
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
