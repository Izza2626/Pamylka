
import "./WhoWeAre.css";

function WhoWeAre() {
  return (
    <section className="who-we-are" aria-labelledby="who-we-are-title">
      <div className="who-we-are__container">

        {/* LEFT CONTENT */}
        <div className="who-we-are__content">
          <span className="who-we-are__eyebrow">
            <span className="who-we-are__eyebrow-line" />
            WHO WE ARE
          </span>

          <h2 id="who-we-are-title" className="who-we-are__title">
            Engineering Clarity
            <br />
            for <span>Better Construction.</span>
          </h2>

          <p className="who-we-are__description">
            PAMYLKA Engineering Services is a Dubai-based detailing firm
            providing rebar detailing, bar bending schedules, and steel
            quantity estimation. We support contractors, structural
            consultants, and fabricators with accurate, standards-compliant
            drawings that improve construction efficiency and minimize errors.
          </p>

          <p className="who-we-are__description who-we-are__description--secondary">
            Built on technical rigor and a forward-thinking mindset, we
            approach every project with clarity, accuracy, and a commitment
            to supporting modern construction.
          </p>

          {/* PRINCIPLES */}
          <div className="who-we-are__principles">

            <div className="who-we-are__principle">
              <span className="who-we-are__principle-number">01</span>
              <div>
                <h3>Engineering Accuracy</h3>
                <p>Detail-oriented technical documentation.</p>
              </div>
            </div>

            <div className="who-we-are__principle">
              <span className="who-we-are__principle-number">02</span>
              <div>
                <h3>Construction Clarity</h3>
                <p>Drawings designed around construction workflows.</p>
              </div>
            </div>

            <div className="who-we-are__principle">
              <span className="who-we-are__principle-number">03</span>
              <div>
                <h3>Technical Adaptability</h3>
                <p>A forward-thinking approach to modern detailing.</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT: EDITORIAL IMAGE GRID */}
        <div className="who-we-are__gallery">

          <div className="who-we-are__gallery-main">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1100&q=85"
              alt="Large-scale construction project"
              loading="lazy"
            />

            <span className="who-we-are__image-index">01 / 03</span>
            <span className="who-we-are__image-tag">
              CONSTRUCTION
            </span>
          </div>

          <div className="who-we-are__gallery-side">

            <div className="who-we-are__gallery-item">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=85"
                alt="Construction professionals at work"
                loading="lazy"
              />

              <span className="who-we-are__image-tag">
                SITE COORDINATION
              </span>
            </div>

            <div className="who-we-are__gallery-item">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=85"
                alt="Architectural building design"
                loading="lazy"
              />

              <span className="who-we-are__image-tag">
                ENGINEERING DESIGN
              </span>
            </div>

          </div>

          {/* Gallery footer */}
          <div className="who-we-are__gallery-footer">
            <span className="who-we-are__gallery-line" />
            <span>PRECISION · CLARITY · COORDINATION</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhoWeAre;
