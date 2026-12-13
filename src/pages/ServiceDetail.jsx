
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MoveUpRight,
} from "lucide-react";

import servicesData from "../data/servicesData";
import {
  SITE_NAME,
  getCanonicalUrl,
  getServiceSeo,
} from "../seo/seoConfig";

import "./ServiceDetail.css";

const capabilityImages = [
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=85",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=85",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=85",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=85",
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=600&q=85",
];

const fallbackImage =
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=90";

function ServiceDetail() {
  const { slug } = useParams();

  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const serviceSeo = getServiceSeo(service.slug);

  const canonicalUrl = getCanonicalUrl(
    serviceSeo?.path || `/services/${service.slug}`
  );

  const seoTitle =
    serviceSeo?.title || `${service.title} | ${SITE_NAME}`;

  const seoDescription =
    serviceSeo?.description || service.description;

  const deliverables = service.deliverables || [];
  const benefits = service.benefits || [];

  const capabilityItems = benefits.length
    ? benefits.slice(0, 5).map((benefit) => ({
        title: benefit.title,
        text: benefit.text,
      }))
    : deliverables.slice(0, 5).map((item) => ({
        title: item,
        text: service.description,
      }));

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:locale" content="en_AE" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
      </Helmet>

      <main className="service-detail">

        {/* =====================================
            FULL WIDTH HERO
        ===================================== */}

        <section className="sd-hero">
          <img
            className="sd-hero__image"
            src={service.image || fallbackImage}
            alt={`${service.title} engineering service`}
            fetchPriority="high"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />

          <div className="sd-hero__overlay" />

          <div className="sd-hero__content">
            <Link className="sd-hero__back" to="/services">
              <ArrowLeft size={15} />
              All Services
            </Link>

            <div className="sd-hero__heading">
              <span className="sd-hero__eyebrow">
                PAMYLKA ENGINEERING SERVICES
              </span>

              <h1>{service.title}</h1>

              {service.subtitle && (
                <p>{service.subtitle}</p>
              )}
            </div>

            <div className="sd-hero__bottom">
              <span>PRECISION IN EVERY DETAIL</span>
              <span>DUBAI · UNITED ARAB EMIRATES</span>
            </div>
          </div>
        </section>

        {/* =====================================
            MAIN WHITE CONTENT PANEL
        ===================================== */}

        <section className="sd-panel">

          {/* INTRODUCTION GRID */}

          <div className="sd-intro">

            {/* Project Scope */}

            <div className="sd-deliverables">
              <span className="sd-section-label">
                WHAT WE DELIVER
              </span>

              <h2>Project Scope</h2>

              {deliverables.length > 0 ? (
                <ul>
                  {deliverables.slice(0, 7).map((item) => (
                    <li key={item}>
                      <Check size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="sd-empty-text">
                  Contact our team to discuss the scope of this service.
                </p>
              )}
            </div>

            {/* Service Overview */}

            <div className="sd-overview">
              <span className="sd-section-label">
                SERVICE OVERVIEW
              </span>

              <h2>
                Engineering Support
                <span>Built Around Your Project.</span>
              </h2>

              <p>{service.description}</p>

              {service.overview && (
                <p>{service.overview}</p>
              )}

              <Link to="/contact" className="sd-text-link">
                Discuss Your Requirements
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Project Enquiry Card */}

            <div className="sd-cta">
              <div className="sd-cta__top">
                <span>LET'S WORK TOGETHER</span>
                <ArrowUpRight size={20} />
              </div>

              <h2>
                Let's Bring Your
                <span>Project to Life.</span>
              </h2>

              <p>
                Tell us about your project requirements.
                Our team is ready to discuss the right
                engineering support for your needs.
              </p>

              <Link to="/contact">
                Discuss Your Project
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* =====================================
              CAPABILITY IMAGE GRID
          ===================================== */}

          {capabilityItems.length > 0 && (
            <div className="sd-capabilities">

              <div className="sd-capabilities__heading">
                <div>
                  <span className="sd-section-label">
                    OUR APPROACH
                  </span>

                  <h2>Engineering That Works Together.</h2>
                </div>

                <span className="sd-capabilities__count">
                  {String(capabilityItems.length).padStart(2, "0")}{" "}
                  <span>CAPABILITIES</span>
                </span>
              </div>

              <div className="sd-capability-grid">
                {capabilityItems.map((item, index) => (
                  <article
                    className="sd-capability"
                    key={`${item.title}-${index}`}
                  >
                    <div className="sd-capability__image">
                      <img
                        src={capabilityImages[index]}
                        alt={item.title}
                        loading="lazy"
                      />

                      <span className="sd-capability__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="sd-capability__content">
                      <h3>{item.title}</h3>

                      <p>{item.text}</p>

                      <span className="sd-capability__arrow">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* =====================================
              BOTTOM CTA
          ===================================== */}

          <div className="sd-bottom">
            <div>
              <span>HAVE A PROJECT IN MIND?</span>
              <h2>Let's discuss your next project.</h2>
            </div>

            <Link to="/contact">
              Get in Touch
              <MoveUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default ServiceDetail;
