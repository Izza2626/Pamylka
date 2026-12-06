import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";

import servicesData from "../data/servicesData";
import {
  SITE_NAME,
  getCanonicalUrl,
  getServiceSeo,
} from "../seo/seoConfig";

import "./ServiceDetail.css";

/* =====================================================
   TECHNICAL DRAWING FALLBACK
===================================================== */

function TechnicalDrawing() {
  return (
    <div
      className="sd-drawing"
      role="img"
      aria-label="Illustrative technical drawing showing a reinforced concrete section and reinforcement layout. This is a decorative concept visual, not a construction drawing."
    >
      <div className="sd-drawing__topline">
        <span>PAMYLKA ENGINEERING</span>
        <span>TECHNICAL DETAIL</span>
      </div>

      <div className="sd-drawing__canvas">
        <div className="sd-drawing__grid" />

        <div className="sd-drawing__dimension sd-drawing__dimension--top">
          <span>SECTION A—A</span>
        </div>

        <div className="sd-drawing__slab">
          <div className="sd-drawing__rebar sd-drawing__rebar--horizontal" />
          <div className="sd-drawing__rebar sd-drawing__rebar--vertical" />
          <div className="sd-drawing__core" />
        </div>

        <div className="sd-drawing__dimension sd-drawing__dimension--left">
          <span>STRUCTURAL DETAIL</span>
        </div>

        <div className="sd-drawing__callout sd-drawing__callout--one">
          <span className="sd-drawing__callout-dot" />
          <span>BAR LAYOUT</span>
        </div>

        <div className="sd-drawing__callout sd-drawing__callout--two">
          <span className="sd-drawing__callout-dot" />
          <span>SECTION DETAIL</span>
        </div>

        <div className="sd-drawing__section-marker">
          <span>A</span>
          <i />
          <span>A</span>
        </div>
      </div>

      <div className="sd-drawing__footer">
        <div>
          <span className="sd-drawing__label">DRAWING TYPE</span>
          <strong>ENGINEERING DETAIL</strong>
        </div>

        <div>
          <span className="sd-drawing__label">REFERENCE</span>
          <strong>ILLUSTRATIVE ONLY</strong>
        </div>

        <span className="sd-drawing__accent" />
      </div>
    </div>
  );
}

/* =====================================================
   SERVICE DETAIL
===================================================== */

function ServiceDetail() {
  const { slug } = useParams();

  // Match route slug with servicesData.
  const service = servicesData.find((item) => item.slug === slug);

  // Redirect invalid service URLs.
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Preserve the original SEO lookup signature.
  const serviceSeo = getServiceSeo(service.slug);

  const canonicalUrl = getCanonicalUrl(
    serviceSeo?.path || `/services/${service.slug}`
  );

  const seoTitle =
    serviceSeo?.title || `${service.title} | ${SITE_NAME}`;

  const seoDescription =
    serviceSeo?.description || service.description;

  const relatedServices = servicesData
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const deliverables = service.deliverables || [];
  const benefits = service.benefits || [];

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

        {/* =================================================
            HERO
        ================================================= */}

        <section className="sd-hero" aria-labelledby="sd-hero-title">
          <div className="sd-container">

            <nav className="sd-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/services">Services</Link>
              <span>/</span>
              <span aria-current="page">{service.title}</span>
            </nav>

            <div className="sd-hero__grid">

              <div className="sd-hero__content">
                <p className="sd-eyebrow">
                  <span />
                  SERVICE {service.number}
                </p>

                <h1 id="sd-hero-title">{service.title}</h1>

                <p className="sd-hero__subtitle">
                  {service.subtitle}
                </p>

                <p className="sd-hero__description">
                  {service.description}
                </p>

                <div className="sd-hero__actions">
                  <Link
                    className="sd-button"
                    to="/contact"
                  >
                    Discuss Your Project
                    <ArrowUpRight size={18} />
                  </Link>

                  <a className="sd-text-link" href="#sd-scope">
                    Explore the service
                    <ArrowDown size={16} />
                  </a>
                </div>

                <div className="sd-hero__note">
                  <span />
                  <p>
                    Our scope and deliverables are defined according
                    to your project requirements.
                  </p>
                </div>
              </div>

              <div className="sd-hero__visual">
                {service.image ? (
                  <img
                    src={service.image}
                    alt={`${service.title} engineering service`}
                    loading="eager"
                    fetchPriority="high"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.nextElementSibling?.classList.add(
                        "sd-hero__fallback--visible"
                      );
                    }}
                  />
                ) : null}

                <div
                  className={`sd-hero__fallback ${
                    service.image ? "" : "sd-hero__fallback--visible"
                  }`}
                >
                  <TechnicalDrawing />
                </div>

                <div className="sd-hero__visual-caption">
                  <span>0{service.number}</span>
                  <div>
                    <strong>{service.title}</strong>
                    <small>PAMYLKA ENGINEERING SERVICES</small>
                  </div>
                  <ArrowUpRight size={20} />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =================================================
            OVERVIEW
        ================================================= */}

        <section
          className="sd-overview"
          id="sd-overview"
          aria-labelledby="sd-overview-title"
        >
          <div className="sd-container">

            <div className="sd-section-label">
              <span>01</span>
              THE SERVICE
            </div>

            <div className="sd-overview__grid">
              <h2 id="sd-overview-title">
                Understanding the
                <span> details that matter.</span>
              </h2>

              <div className="sd-overview__content">
                <p>{service.overview}</p>

                <p>{service.description}</p>

                <a href="#sd-scope" className="sd-inline-link">
                  View scope of work
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>

            <div className="sd-overview__footer">
              <span>PRECISION</span>
              <i />
              <span>CLARITY</span>
              <i />
              <span>COORDINATION</span>
            </div>

          </div>
        </section>

        {/* =================================================
            SCOPE AND DELIVERABLES
        ================================================= */}

        <section
          className="sd-scope"
          id="sd-scope"
          aria-labelledby="sd-scope-title"
        >
          <div className="sd-container">

            <div className="sd-scope__heading">
              <div>
                <div className="sd-section-label">
                  <span>02</span>
                  SCOPE OF WORK
                </div>

                <h2 id="sd-scope-title">
                  What this service can include<span>.</span>
                </h2>
              </div>

              <p>
                The final scope depends on the available project
                information, agreed requirements and required
                deliverables.
              </p>
            </div>

            <div className="sd-scope__list">
              {deliverables.map((deliverable, index) => (
                <article
                  className="sd-scope-item"
                  key={deliverable}
                >
                  <span className="sd-scope-item__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{deliverable}</h3>

                  <ArrowUpRight
                    className="sd-scope-item__arrow"
                    size={20}
                  />
                </article>
              ))}
            </div>

            <div className="sd-scope__note">
              <span>i</span>
              <p>
                Final deliverables, file formats, revisions and
                submission requirements should be confirmed in the
                project quotation or agreed scope.
              </p>
            </div>

          </div>
        </section>

        {/* =================================================
            PROJECT INFORMATION
        ================================================= */}

        <section
          className="sd-inputs"
          aria-labelledby="sd-inputs-title"
        >
          <div className="sd-container sd-inputs__grid">

            <div className="sd-inputs__heading">
              <div className="sd-section-label">
                <span>03</span>
                PROJECT PREPARATION
              </div>

              <h2 id="sd-inputs-title">
                Information that helps define the work.
              </h2>

              <p>
                Providing current and coordinated project information
                helps establish requirements, clarify assumptions and
                identify outstanding questions.
              </p>
            </div>

            <div className="sd-inputs__list">
              {[
                "Relevant structural drawings and project documents.",
                "Project specifications and applicable requirements.",
                "Required deliverables and submission formats.",
                "Project schedule and agreed scope of work.",
                "Available revisions and design clarifications.",
              ].map((input, index) => (
                <div className="sd-input-row" key={input}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{input}</p>
                  <Check size={17} />
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* =================================================
            BENEFITS
        ================================================= */}

        <section
          className="sd-benefits"
          aria-labelledby="sd-benefits-title"
        >
          <div className="sd-container sd-benefits__grid">

            <div className="sd-benefits__heading">
              <div className="sd-section-label">
                <span>04</span>
                THE VALUE
              </div>

              <h2 id="sd-benefits-title">
                Support for clearer
                <span> project coordination.</span>
              </h2>

              <p>
                Our service approach focuses on clear documentation
                and agreed project requirements. The exact scope and
                responsibilities are established for each project.
              </p>
            </div>

            <div className="sd-benefits__list">
              {benefits.map((benefit, index) => (
                <article
                  className="sd-benefit"
                  key={benefit.title}
                >
                  <span className="sd-benefit__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.text}</p>
                  </div>

                  <ArrowUpRight size={19} />
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* =================================================
            RELATED SERVICES
        ================================================= */}

        <section
          className="sd-related"
          aria-labelledby="sd-related-title"
        >
          <div className="sd-container">

            <div className="sd-related__heading">
              <div>
                <div className="sd-section-label">
                  <span>05</span>
                  EXPLORE MORE
                </div>

                <h2 id="sd-related-title">
                  Other engineering services<span>.</span>
                </h2>
              </div>

              <Link to="/services" className="sd-inline-link">
                View all services
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="sd-related__list">
              {relatedServices.map((item) => (
                <Link
                  className="sd-related__item"
                  to={`/services/${item.slug}`}
                  key={item.slug}
                >
                  <span className="sd-related__number">
                    {item.number}
                  </span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>

                  <ArrowUpRight size={21} />
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* =================================================
            CTA
        ================================================= */}

        <section className="sd-cta" aria-labelledby="sd-cta-title">
          <div className="sd-container">

            <div className="sd-cta__topline">
              PAMYLKA <span>/</span> ENGINEERING SERVICES
            </div>

            <div className="sd-cta__content">
              <div>
                <p className="sd-cta__eyebrow">
                  LET'S DISCUSS YOUR PROJECT
                </p>

                <h2 id="sd-cta-title">
                  Need support with
                  <span> {service.title.toLowerCase()}?</span>
                </h2>

                <p className="sd-cta__description">
                  Share your project requirements and available
                  documentation to discuss the appropriate scope of work.
                </p>
              </div>

              <Link to="/contact" className="sd-cta__button">
                Request a Quote
                <ArrowUpRight size={20} />
              </Link>
            </div>

            <div className="sd-cta__footer">
              <span>{service.title}</span>
              <span>ENGINEERING WITH CLARITY</span>
            </div>

          </div>
        </section>

      </main>
    </>
  );
}

export default ServiceDetail;