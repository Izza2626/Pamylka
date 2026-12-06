
import "./MissionVision.css";

function MissionVision() {
  return (
    <section
      className="mission-vision"
      aria-label="Our mission and vision"
    >
      {/* Mission Panel */}
      <article className="mission-vision__panel mission-vision__panel--mission">
        <div className="mission-vision__background" />

        <div className="mission-vision__overlay" />

        <div className="mission-vision__content">
          <h2>Mission</h2>

          <span className="mission-vision__line" />

          <p>
            To deliver precise, efficient, and dependable rebar
            detailing solutions that help our clients build with
            confidence. We are committed to technical accuracy,
            clear communication, and reliable project support.
          </p>
        </div>
      </article>

      {/* Vision Panel */}
      <article className="mission-vision__panel mission-vision__panel--vision">
        <div className="mission-vision__background" />

        <div className="mission-vision__overlay" />

        <div className="mission-vision__content">
          <h2>Vision</h2>

          <span className="mission-vision__line" />

          <p>
            To become a trusted rebar detailing partner,
            recognized for technical accuracy, responsiveness,
            and a client-first approach. We aim to contribute
            to better construction through dependable engineering
            solutions and coordinated workflows.
          </p>
        </div>
      </article>
    </section>
  );
}

export default MissionVision;
