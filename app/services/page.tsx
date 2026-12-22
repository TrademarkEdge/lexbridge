
import Link from "next/link";
import QuickContact from "@/app/components/ContactSection";
import { categories } from "@/app/Data/categories";
import ServicesCatalog from "@/app/components/services/ServicesCatalog";

const deliverables = [
  "Initial review of the information and supporting materials provided",
  "Case-specific research and professional documentation",
  "Coordination with relevant experts where appropriate",
  "Evidence organisation and supporting document preparation",
  "Quality review and delivery of agreed documentation",
];

export default function ServicesPage() {
  return (
    <main>
      <header className="site-header">
        <div className="container navbar">
          <Link href="/" className="brand">
            LEXBRIDGE
            <span>EVALUATIONS</span>
          </Link>

          <nav className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/#practice">Practice Areas</Link>
            <Link href="/#attorneys">For Attorneys</Link>
          </nav>

          <Link href="/#contact" className="nav-cta">
            Contact Us
          </Link>
        </div>
      </header>

      {/* <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">OUR PROFESSIONAL SERVICES</p>
            <h1>
              Documentation
              <br />
              <span>with purpose.</span>
            </h1>
            <p>
              Immigration research, expert opinion coordination and
              structured petition support for individuals and US
              immigration law firms.
            </p>
            <div className="hero-actions">
              <Link href="/pricing" className="button-primary">
                View Our Pricing
              </Link>
              <Link href="/#contact" className="button-secondary">
                Make an Enquiry
              </Link>
            </div>
          </div>

          <img
            className="hero-photo"
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85"
            alt="Professionals with visible faces collaborating in an office"
          />
        </div>
      </section> */}

      <section className="section-padding">
  <div className="container">
    <div className="section-heading">
      <p className="eyebrow">OUR CORE SERVICES</p>

      <h2>Specialist support for complex immigration matters.</h2>

      <p>
        Professional evaluations, expert opinion letters and
        immigration documentation support for employment-based cases.
      </p>
    </div>

    <ServicesCatalog />
  </div>
</section>

      <section className="attorney-section section-padding">
        <div className="container attorney-grid">
          <div>
            <p className="eyebrow">SPECIALISED CASE CATEGORIES</p>
            <h2 style={{ color: "var(--teal)", margin: "15px 0 20px" }}>
              Immigration pathways we support.
            </h2>
            <p style={{ color: "var(--muted)" }}>
              Our research and documentation services cover selected
              employment-based immigration categories. The specific
              deliverables depend on the case and the agreed scope.
            </p>
            <Link href="/pricing" className="button-primary" style={{ marginTop: 25 }}>
              Explore Pricing
            </Link>
          </div>

          <img
            className="attorney-photo"
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1100&q=85"
            alt="Professional woman with a visible face in a business setting"
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">IMMIGRATION CATEGORIES</p>
            <h2>Our areas of focus.</h2>
          </div>

          <div className="service-grid">
            {categories.map((category) => (
              <article className="service-card" key={category.code}>
                <p className="eyebrow">{category.code}</p>

                <h3>{category.title}</h3>
                <p className="service-type">{category.serviceType}</p>

                <p>{category.description}</p>

                <div className="service-price">
                  <span className="service-price-label">Starting from</span>
                  <strong>{category.price}</strong>
                </div>

                <Link
                  href={`/services/${category.slug}`}
                  className="text-link"
                >
                  Explore Service →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="price-section section-padding">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">OUR DELIVERY APPROACH</p>
            <h2>What goes into the work.</h2>
            <p style={{ color: "#E1E9E6" }}>
              Depending on the service and agreed scope, our engagements
              may involve:
            </p>
          </div>

          <div className="price-card">
            <h3>Professional preparation and coordination</h3>
            <ul style={{ paddingLeft: 22, marginTop: 20, lineHeight: 2.2 }}>
              {deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-info">
            <p className="eyebrow">LET'S DISCUSS YOUR MATTER</p>
          <h2>Find the right support for your case.</h2>
          <p style={{ color: "#E1E9E6", marginTop: 18 }}>
            Contact us with a brief description of the service you require.
            We will discuss suitability, scope, timing and applicable fees.
          </p>
          <a
            className="email-link"
            href="mailto:info@lexbridgeevaluations.com"
          >
            info@lexbridgeevaluations.com
          </a>
          </div>
        <div className="contact-form-card">
              <QuickContact
                asSection={false}
                eyebrow=""
                title=""
                description=""
                source="home-page"
                />
            </div>
                </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <Link href="/" className="brand" style={{ color: "white" }}>
            LEXBRIDGE
            <span>EVALUATIONS</span>
          </Link>
          <p>Immigration Research & Professional Support</p>
          <p>© {new Date().getFullYear()} LexBridge Evaluations.</p>
          <small>
            LexBridge Evaluations is a professional support provider,
            not a US law firm. Legal advice, strategy and filing remain
            the responsibility of qualified legal counsel.
          </small>
        </div>
      </footer>
    </main>
  );
}
