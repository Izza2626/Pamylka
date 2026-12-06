
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./ServicesOverview.css";

const services = [
  {
    number: "01",
    title: "Rebar Detailing",
    description:
      "Precise reinforcement drawings for clear construction execution.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85",
    slug: "/services/rebar-detailing",
  },
  {
    number: "02",
    title: "Bar Bending Schedules",
    description:
      "Accurate reinforcement schedules for fabrication and site work.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85",
    slug: "/services/bar-bending-schedules",
  },
  {
    number: "03",
    title: "Rebar Estimation",
    description:
      "Reliable quantity calculations for better material planning.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
    slug: "/services/rebar-estimation",
  },
  {
    number: "04",
    title: "GA Drawings",
    description:
      "Clear general arrangement drawings for project coordination.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=85",
    slug: "/services/ga-drawings",
  },
  {
    number: "05",
    title: "BIM-Integrated Detailing",
    description:
      "Coordinated digital detailing for efficient project workflows.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=85",
    slug: "/services/bim-integrated-detailing",
  },
  {
    number: "06",
    title: "Site Support & Reconciliation",
    description:
      "Technical support aligned with site requirements and quantities.",
    image:
      "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=900&q=85",
    slug: "/services/site-support-reconciliation",
  },
];

function ServicesOverview() {
  return (
    <section className="services-overview" id="services-overview">
      <div className="services-overview__container">

        {/* Section heading */}
        <div className="services-overview__header">
          <div className="services-overview__heading">
            <div className="services-overview__eyebrow">
              <span className="services-overview__eyebrow-dot" />
              OUR SERVICES
            </div>

            <h2>Engineering capabilities, together.</h2>
          </div>

          <Link
            to="/contact"
            className="services-overview__header-link"
          >
            Discuss a project
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Service cards */}
        <div className="services-overview__grid">
          {services.map((service) => (
            <Link
              to={service.slug}
              className="service-card"
              key={service.number}
            >
              <div className="service-card__image-wrap">
                <img
                  src={service.image}
                  alt=""
                  className="service-card__image"
                  loading="lazy"
                />

                <span className="service-card__number">
                  {service.number}
                </span>
              </div>

              <div className="service-card__content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-card__footer">
                  <span className="service-card__icon">
                    <ArrowUpRight size={14} />
                  </span>

                  <span>Explore service</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ServicesOverview;
