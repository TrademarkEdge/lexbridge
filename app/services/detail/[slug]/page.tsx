import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/app/Data/services";
import { parsePriceAmount } from "@/lib/price";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import PayButton from "@/app/components/paystack/PayButton";

import styles from "./ServiceDetail.module.css";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const amount = parsePriceAmount(service.price);
  const canPay = amount !== null;

  return (
    <main className={styles.page}>
      <Header />

      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <Link href="/services" className={styles.backLink}>
            ← Back to Services
          </Link>

          <p className={styles.category}>{service.category}</p>

          <h1 className={styles.heroTitle}>{service.title}</h1>

          <p className={styles.subtitle}>{service.subtitle}</p>

          <div className={styles.heroPrice}>
            <p className={styles.priceLabel}>Service Fee</p>
            <p className={styles.price}>{service.price}</p>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.content}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>Overview</h2>
            <p className={styles.paragraph}>{service.description}</p>
          </div>

          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>How We Help</h2>
            <p className={styles.paragraph}>{service.howWeHelp}</p>
          </div>

          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>What Our Service Covers</h2>

            <ul className={styles.featureList}>
              {service.features.map((feature, index) => (
                <li key={index} className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {service.suitableFor && (
            <div className={styles.infoBox}>
              <h2 className={styles.infoBoxTitle}>Suitable For</h2>
              <p className={styles.infoBoxText}>{service.suitableFor}</p>
            </div>
          )}

          {service.note && (
            <div className={`${styles.infoBox} ${styles.noteBox}`}>
              <h2 className={styles.infoBoxTitle}>Important Information</h2>
              <p className={styles.infoBoxText}>{service.note}</p>
            </div>
          )}
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.sidebarCard}>
            <p className={styles.sidebarLabel}>Service Fee</p>

            <p className={styles.sidebarPrice}>{service.price}</p>

            <p className={styles.sidebarDescription}>
              Prices are LexBridge service fees in USD, not USCIS filing
              fees or government charges. Final pricing may vary depending
              on case complexity, supporting evidence and the agreed scope
              of work. Delivery: 2–5 business days.
            </p>

            <div className={styles.sidebarActions}>
              <Link
                href={`/contact?service=${service.slug}`}
                className={styles.primaryButton}
              >
                Request a Consultation
              </Link>

              {canPay ? (
                <div className={styles.payWrap}>
                  <PayButton
                    serviceId={service.slug}
                    price={`$${amount}`}
                  />
                </div>
              ) : (
                <p className={styles.customPriceNote}>
                  This service is priced individually. Request a
                  consultation and we will confirm the scope and fee.
                </p>
              )}
            </div>

            <p className={styles.disclaimer}>
              Professional evaluations and documentation support.
              No immigration outcome is guaranteed.
            </p>
          </div>
        </aside>
      </section>

      <Footer />
    </main>
  );
}