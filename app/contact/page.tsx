
"use client";

import { useState } from "react";
import { Upload } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
const [fileName, setFileName] = useState("");

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  const formData = new FormData(e.currentTarget);

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    

    if (!response.ok) {
      throw new Error(result.error);
    }

    setSubmitted(true);
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <main>
      <header className="site-header">
        <nav className="navbar container">
          <a className="brand" href="/">LexBridge Evaluations</a>
          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/pricing">Pricing</a>
            <a href="/practice-areas">Practice Areas</a>
            <a href="/attorneys">For Attorneys</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </div>
        </nav>
      </header>

      <section className="section-padding">
        <div className="container">
          <p className="eyebrow">GET IN TOUCH</p>
          <h1>Let's discuss your requirements.</h1>
          <p>
            Whether you are seeking immigration documentation
            support or represent a law firm interested in a
            professional partnership, we'd be glad to hear from you.
          </p>

          <div className="service-grid" style={{ marginTop: 40 }}>
            <section className="service-card">
              <h2>Send an enquiry</h2>

              {submitted ? (
                <p>
                  Thank you for your enquiry. Please email us
                  directly if you need immediate assistance.
                </p>
              ) : (
                <form
  onSubmit={handleSubmit}
  style={{
    display: "grid",
    gap: 16,
    marginTop: 24,
  }}
>
                  <label>
                    Full name
                    <input
                      name="name"
                      required
                      type="text"
                      style={{ width: "100%", padding: 12, marginTop: 6 }}
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      name="email"
                      required
                      type="email"
                      style={{ width: "100%", padding: 12, marginTop: 6 }}
                    />
                  </label>

                  <label>
                    I am enquiring as
                    <select
                      name="enquiry_type"
                      required
                      style={{ width: "100%", padding: 12, marginTop: 6 }}
                    >
                      <option value="">Select an option</option>
                      <option value="Individual client">Individual client</option>
                      <option value="US immigration law firm">US immigration law firm</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label>
                    Service required
                    <select
                      name="service"
                      required
                      style={{ width: "100%", padding: 12, marginTop: 6 }}
                    >
                      <option value="">Select a service</option>
                      <option value="Expert Opinion Letter">Expert Opinion Letter</option>
                      <option value="Full Case Packet Preparation">Full Case Packet Preparation</option>
                      <option value="Recommendation Letter">Recommendation Letter</option>
                      <option value="RFE or NOID Support">RFE or NOID Support</option>
                      <option value="Attorney Retainer">Attorney Retainer</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  <label style={{ display: "block" }}>
  Attach an image (Optional)

  <div
    style={{
      marginTop: 8,
      border: "1px dashed #B8924A",
      borderRadius: 10,
      padding: 16,
      background: "#fafafa",
    }}
  >
    <input
      type="file"
      name="attachment"
      accept="image/jpeg,image/png,image/webp, application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      style={{ display: "none" }}
      id="imageUpload"
      onChange={(e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
          setError("Image size must be less than 2 MB.");
          e.target.value = "";
          return;
        }

        setError("");
        setFileName(file.name);
        setPreview(URL.createObjectURL(file));
      }}
    />

    <label
      htmlFor="imageUpload"
      style={{
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <Upload size={28} color="#B8924A" strokeWidth={2} />

      <div>
        <strong style={{ color: "#0F1F3D" }}>
          Click to upload image
        </strong>

        <p style={{ fontSize: 12, margin: "4px 0 0", color: "#777" }}>
          JPG, PNG or WEBP (Max 2 MB)
        </p>
      </div>
    </label>

    {preview && (
      <div
        style={{
          marginTop: 16,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: 10,
          background: "#fff",
          border: "1px solid #ddd",
          borderRadius: 8,
        }}
      >
        <img
          src={preview}
          alt="Selected image preview"
          style={{
            width: 65,
            height: 65,
            objectFit: "cover",
            borderRadius: 6,
          }}
        />

        <div style={{ flex: 1, minWidth: 0 }}>
          <strong
            style={{
              fontSize: 13,
              display: "block",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {fileName}
          </strong>

          <small style={{ color: "green" }}>
            Image selected
          </small>
        </div>

        <button
          type="button"
          onClick={() => {
            setPreview(null);
            setFileName("");

            const input = document.getElementById(
              "imageUpload"
            ) as HTMLInputElement;

            input.value = "";
          }}
          style={{
            border: "none",
            background: "#fee2e2",
            color: "#dc2626",
            borderRadius: 6,
            padding: "7px 10px",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
      </div>
    )}
  </div>
</label>
                  <label>
                    Tell us briefly about your requirements
                    <textarea
                      name="message"
                      required
                      rows={5}
                      style={{ width: "100%", padding: 12, marginTop: 6 }}
                    />
                  </label>

                  <button
  className="button-primary"
  type="submit"
  disabled={loading}
>
  {loading ? "Sending..." : "Submit enquiry"}
</button>

{error && <p style={{ color: "red" }}>{error}</p>}
                </form>
              )}
            </section>

            <section className="service-card">
              <p className="eyebrow">EMAIL US DIRECTLY</p>
              <h2>Prefer email?</h2>
              <p>
                You can contact our team directly using the
                address below.
              </p>
              <a
                className="email-link"
                href="mailto:info@lexbridgeevaluations.com"
                style={{ overflowWrap: "anywhere" }}
              >
                info@lexbridgeevaluations.com
              </a>

              <div style={{ marginTop: 32 }}>
                <h3>Before contacting us</h3>
                <p>
                  Please avoid sending passports, identification
                  documents or confidential case records through
                  this general enquiry form. We can discuss
                  appropriate document-sharing arrangements
                  separately.
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>

      <div className="container">
        <p style={{ margin: "32px 0", fontSize: 13 }}>
          LexBridge Evaluations is not a US law firm and does not
          provide legal advice. Legal advice, case strategy,
          final review and filing remain the responsibility of
          the supervising US attorney.
        </p>
      </div>

      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} LexBridge Evaluations.
          All rights reserved.
        </div>
      </footer>
    </main>
  );
}
