import { categories } from "@/app/Data/categories";
import { notFound } from "next/navigation";
import Link from "next/link";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import PayButton from "@/app/components/paystack/PayButton";

import type { Metadata } from "next";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({
    id: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = categories.find((category) => category.slug === id);

  if (!service) {
    return { title: "Service Not Found | LexBridge Evaluations" };
  }

  return {
    title: `${service.code} ${service.serviceType} | LexBridge Evaluations`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const service = categories.find((category) => category.slug === id);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <Header />

      <section className="service-detail-hero">
        <div className="container">
          <Link href="/services" className="service-back">
            ← Back to Services
          </Link>

          <div>
            <span className="service-badge">{service.code}</span>
          </div>

          <p className="eyebrow">Immigration Research & Professional Support</p>

          <h1>{service.title}</h1>

          <p className="service-type">{service.serviceType}</p>

          <div className="service-price">
            <span className="service-price-label">Starting from</span>
            <strong>{service.price}</strong>
          </div>

          <p className="service-detail-description">{service.overview}</p>

          <h2 className="service-detail-subheading">How we help</h2>
          <p className="service-detail-description">{service.howWeHelp}</p>

          <ul className="service-detail-notes">
            <li>Delivery: 2–5 business days.</li>
            <li>
              Prices are LexBridge service fees in USD, not USCIS filing fees
              or government charges.
            </li>
            <li>
              Final pricing may vary depending on case complexity, evidence
              volume and the agreed scope of work.
            </li>
          </ul>

          <div className="service-detail-actions">
            <Link href="/services#contact" className="button-secondary">
              Request a Consultation
            </Link>

            <PayButton serviceId={service.slug} price={service.price} />
          </div>

          <small className="service-detail-disclaimer">
            Expert opinion letters are supporting evidence. They do not by
            themselves establish eligibility or guarantee an immigration
            outcome. LexBridge Evaluations is not a US law firm and does not
            provide legal representation.
          </small>

          <div style={{ marginTop: 24 }}>
            <Link href="/services" className="service-back">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}