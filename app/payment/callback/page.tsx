import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { findService, priceToSubunit } from "@/lib/paystack";
import styles from "./callback.module.css";

interface PaymentData {
  status: string;
  amount: number;
  reference: string;
  currency: string;
  metadata?: {
    serviceId?: string;
    serviceName?: string;
  };
}

async function verify(reference: string) {
  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!secretKey) {
      return {
        ok: false as const,
        reason: "Payment verification configuration missing.",
      };
    }

    const res = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    const json = await res.json();

    if (!res.ok || !json.status) {
      return {
        ok: false as const,
        reason: json.message || "Payment verification failed.",
      };
    }

    const data: PaymentData = json.data;

    // Check payment status
    if (data.status !== "success") {
      return {
        ok: false as const,
        reason: `Payment ${data.status}.`,
      };
    }

    // Find service using metadata
    const serviceId = data.metadata?.serviceId;

    if (!serviceId) {
      return {
        ok: false as const,
        reason: "Service information not found.",
      };
    }

    const found = findService(serviceId);

    if (!found) {
      return {
        ok: false as const,
        reason: "Service not found.",
      };
    }

    // Verify amount
    const expectedAmount = priceToSubunit(found.price);

    if (!expectedAmount || data.amount !== expectedAmount) {
      return {
        ok: false as const,
        reason: "Payment amount does not match the service price.",
      };
    }

    // Verify currency
    const expectedCurrency = process.env.PAYSTACK_CURRENCY || "USD";

    if (data.currency !== expectedCurrency) {
      return {
        ok: false as const,
        reason: "Payment currency mismatch.",
      };
    }

    return {
      ok: true as const,
      data,
      service: found,
    };
  } catch (error) {
    console.error("Paystack verification error:", error);

    return {
      ok: false as const,
      reason: "Unable to verify payment. Please try again.",
    };
  }
}

export default async function PaymentCallback({
  searchParams,
}: {
  searchParams: Promise<{
    reference?: string;
    trxref?: string;
  }>;
}) {
  const params = await searchParams;

  const reference = params.reference || params.trxref;

  const result = reference
    ? await verify(reference)
    : {
        ok: false as const,
        reason: "Payment reference not found.",
      };

  return (
  <>
    <Header />

    <section className={styles.container}>
      <div className={styles.card}>
        {result.ok ? (
          <>
            <div className={`${styles.icon} ${styles.successIcon}`}>
              ✓
            </div>

            <h1 className={styles.title}>
              Payment Successful!
            </h1>

            <p className={styles.description}>
              Your payment has been successfully verified.
              Thank you for choosing LexBridge Evaluations.
            </p>

            <div className={styles.details}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Service</span>
                <span className={styles.detailValue}>
                  {result.service.title}
                </span>
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Amount</span>
                <span className={styles.detailValue}>
                  {result.data.currency}{" "}
                  {(result.data.amount / 100).toFixed(2)}
                </span>
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Reference</span>
                <span className={styles.detailValue}>
                  {result.data.reference}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className={`${styles.icon} ${styles.errorIcon}`}>
              ✕
            </div>

            <h1 className={styles.title}>
              Payment Not Completed
            </h1>

            <p className={styles.description}>
              {result.reason}
            </p>
          </>
        )}

        <Link href="/services" className={styles.button}>
          Back to Services →
        </Link>
      </div>
    </section>

    <Footer />
  </>
);
}