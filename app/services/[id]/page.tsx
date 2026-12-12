import { categories } from "@/app/Data/categories";
import { notFound } from "next/navigation";
import Link from "next/link";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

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

  const service = categories.find(
    (category) => category.slug === id
  );

  if (!service) {
    return {
      title: "Service Not Found | LexBridge Evaluations",
    };
  }

  return {
    title: `${service.title} | LexBridge Evaluations`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps) {
  const { id } = await params;

  const service = categories.find(
    (category) => category.slug === id
  );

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
            <span className="service-badge">
              {service.code}
            </span>
          </div>

          <p className="eyebrow">
            Immigration Research & Professional Support
          </p>

          <h1>{service.title}</h1>

          <p className="service-detail-description">
            {service.description}
          </p>

          <div className="service-detail-actions">
            <Link
              href={`/payment?service=${encodeURIComponent(service.code)}`}
              className="button-primary"
            >
              Proceed to Payment →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}