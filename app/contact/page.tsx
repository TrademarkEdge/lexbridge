
"use client";

import { useState } from "react";
import { Upload } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
const [fileName, setFileName] = useState("");
const [files, setFiles] = useState<File[]>([]);
const [uploading, setUploading] = useState(false);

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  const formData = new FormData(e.currentTarget);

  try {
    setUploading(true);

    const uploadedFiles: {
      name: string;
      url: string;
    }[] = [];

    // Upload files one by one
    for (const file of files) {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

  // Generate secure signature
  const signResponse = await fetch("/api/upload/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ext }),
  });

      const signData = await signResponse.json();

      if (!signResponse.ok) {
        throw new Error(signData.error || "Upload authorization failed.");
      }

      const cloudinaryForm = new FormData();

      cloudinaryForm.append("file", file);
      cloudinaryForm.append("api_key", signData.apiKey);
      cloudinaryForm.append("timestamp", String(signData.timestamp));
      cloudinaryForm.append("signature", signData.signature);
      cloudinaryForm.append("folder", signData.folder);
      cloudinaryForm.append("public_id", signData.publicId);

      // Upload directly to Cloudinary
      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signData.cloudName}/raw/upload`,
        {
          method: "POST",
          body: cloudinaryForm,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadData.error?.message || "File upload failed.");
      }

      uploadedFiles.push({
        name: file.name,
        url: uploadData.secure_url,
      });
    }

    setUploading(false);

    // Send form and uploaded file links to contact API
    formData.delete("attachment");
    formData.append("attachments", JSON.stringify(uploadedFiles));

    const response = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Something went wrong.");
    }

    setSubmitted(true);
    setFiles([]);
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong."
    );
  } finally {
    setLoading(false);
    setUploading(false);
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
                  <label>
  Upload Documents (Optional)

  <input
    type="file"
    name="attachment"
    multiple
    accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx"
    onChange={(e) => {
      const selectedFiles = Array.from(e.target.files || []);

      setFiles((previous) => [
        ...previous,
        ...selectedFiles,
      ]);

      e.target.value = "";
    }}
    style={{
      display: "block",
      width: "100%",
      marginTop: 10,
      padding: 12,
      border: "1px dashed #BD7958",
      borderRadius: 8,
    }}
  />

  <small>
    Select multiple documents (PDF, Word, JPG, PNG).
  </small>

  {files.length > 0 && (
    <div style={{ marginTop: 15 }}>
      {files.map((file, index) => (
        <div
          key={`${file.name}-${index}`}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 10,
            marginBottom: 8,
            background: "#f5f5f5",
            borderRadius: 6,
          }}
        >
          <span>{file.name}</span>

          <button
            type="button"
            onClick={() =>
              setFiles((previous) =>
                previous.filter((_, i) => i !== index)
              )
            }
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )}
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
  {uploading
    ? "Uploading Documents..."
    : loading
      ? "Sending Enquiry..."
      : "Submit Enquiry"}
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
