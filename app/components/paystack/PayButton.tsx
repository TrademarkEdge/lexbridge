"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

import styles from "./PayButton.module.css";

type Props = {
  serviceId: string;
  price?: string | null;
  contactHref?: string;
};

export default function PayButton({
  serviceId,
  price,
  contactHref = "/#contact",
}: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validEmail = /^\S+@\S+\.\S+$/.test(email);

  async function handlePay() {
    if (loading) return;

    if (!validEmail) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ serviceId, email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      window.location.href = data.authorization_url;
    } catch (e: unknown) {
      setError(
        e instanceof Error ? e.message : "Something went wrong"
      );
      setLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      {price ? (
        <>
          <h3 className={styles.heading}>
            Ready to get started?
          </h3>

          <p className={styles.description}>
            Enter your email and we&apos;ll take you to secure checkout.
          </p>

          <div className={styles.inputWrapper}>
            <Mail size={18} className={styles.mailIcon} />

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              autoComplete="email"
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handlePay();
              }}
              className={`${styles.input} ${
                error ? styles.inputError : ""
              }`}
            />
          </div>

          <button
            type="button"
            onClick={handlePay}
            disabled={loading || !email}
            className={styles.button}
          >
            {loading ? (
              <>
                <Loader2 size={18} className={styles.spinner} />
                Redirecting to checkout...
              </>
            ) : (
              <>
                Pay {price} &amp; Proceed
                <ArrowRight size={18} className={styles.arrow} />
              </>
            )}
          </button>

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          <div className={styles.securityInfo}>
            <span className={styles.securityItem}>
              <Lock size={14} />
              Secured by Paystack
            </span>

            <span className={styles.securityItem}>
              <ShieldCheck size={14} />
              256-bit encryption
            </span>
          </div>
        </>
      ) : (
        <>
          <h3 className={styles.heading}>
            Need a custom quote?
          </h3>

          <p className={styles.description}>
            This service is priced per case. Get in touch and
            we&apos;ll reply with a quote.
          </p>

          <Link
            href={contactHref}
            className={`${styles.button} ${styles.outlineButton}`}
          >
            Request a Quote
            <ArrowRight size={18} className={styles.arrow} />
          </Link>
        </>
      )}
    </div>
  );
}