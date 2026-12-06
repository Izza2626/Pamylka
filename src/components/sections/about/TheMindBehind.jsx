
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./TheMindBehind.css";

function TheMindBehind() {
  return (
    <section
      className="mind-behind"
      aria-labelledby="mind-behind-title"
    >
      <div className="mind-behind__container">

        {/* Left: Founder Visual */}
        <div className="mind-behind__visual">

          {/* Yusuf */}
          <div className="mind-behind__founder mind-behind__founder--yusuf">
            <img
              src="/images/team/yusuf.jpg"
              alt="Yusuf, founder of PAMYLKA"
              className="mind-behind__founder-image"
              loading="lazy"
            />

            <div className="mind-behind__founder-overlay">
              <span className="mind-behind__founder-role">
                FOUNDER
              </span>
              <h3>Yusuf</h3>
            </div>
          </div>

          {/* Amol */}
          <div className="mind-behind__founder mind-behind__founder--amol">
            <img
              src="/images/team/amol.jpg"
              alt="Amol, founder of PAMYLKA"
              className="mind-behind__founder-image"
              loading="lazy"
            />

            <div className="mind-behind__founder-overlay">
              <span className="mind-behind__founder-role">
                FOUNDER
              </span>
              <h3>Amol</h3>
            </div>
          </div>

          {/* Bottom Foundation Tag */}
          <div className="mind-behind__bottom-tag">
            <span className="mind-behind__bottom-label">
              OUR FOUNDATION
            </span>

            <div className="mind-behind__bottom-words">
              <span>Precision</span>
              <span>Trust</span>
              <span>Progress</span>
            </div>
          </div>

        </div>

        {/* Right: Section Content */}
        <div className="mind-behind__content">

          <span className="mind-behind__eyebrow">
            THE MIND BEHIND PAMYLKA
          </span>

          <h2 id="mind-behind-title">
            Two minds.
            <br />
            <span>One vision.</span>
          </h2>

          <p className="mind-behind__intro">
            Behind PAMYLKA are two founders united by a shared
            vision to bring greater precision, clarity and
            reliability to engineering detailing.
          </p>

          <p className="mind-behind__description">
            With a commitment to technical excellence and a
            forward-thinking approach, Yusuf and Amol aim to
            support modern construction through dependable
            engineering solutions and coordinated workflows.
          </p>

          <Link
            to="/services"
            className="mind-behind__button"
          >
            EXPLORE SERVICES
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </div>
    </section>
  );
}

export default TheMindBehind;
