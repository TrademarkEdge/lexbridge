"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "pdf", "doc", "docx"];
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const ACCEPT =
  ".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,image/jpeg,image/png,image/webp,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const ENQUIRY_TYPES = [
  "Individual client",
  "US immigration law firm",
  "Other",
];

const SERVICES = [
  "Expert Opinion Letter",
  "Full Case Packet Preparation",
  "Recommendation Letter",
  "RFE or NOID Support",
  "Attorney Retainer",
  "Other",
];

type Status = "idle" | "loading" | "success" | "error";

export type QuickContactProps = {
  /** Small gold label above the heading. Pass "" to hide */
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Preselect a service (e.g. on a service-specific page) */
  defaultService?: string;
  /** Preselect enquiry type */
  defaultEnquiryType?: string;
  /** Tracks which page the enquiry came from (sent as "source") */
  source?: string;
  endpoint?: string;
  /** Wrap in <section className="container"> with padding */
  asSection?: boolean;
  /** Show the optional attachment box */
  allowAttachment?: boolean;
  submitLabel?: string;
  successMessage?: string;
  onSuccess?: () => void;
  className?: string;
};

export default function QuickContact({
  eyebrow = "GET IN TOUCH",
  title = "Let's discuss your requirements.",
  description = "Whether you are seeking immigration documentation support or represent a law firm, we'd be glad to hear from you.",
  defaultService = "",
  defaultEnquiryType = "",
  source,
  endpoint = "/api/contact",
  asSection = true,
  allowAttachment = true,
  submitLabel = "Submit enquiry",
  successMessage = "Thank you for your enquiry. Please email us directly if you need immediate assistance.",
  onSuccess,
  className = "",
}: QuickContactProps) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState("");

  const loading = status === "loading";

  // free the blob URL when it changes / on unmount
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const clearFile = () => {
    setPreview(null);
    setFileName("");
    setFileError("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      clearFile();
      setFileError("Unsupported file type. Use JPG, PNG, WEBP, PDF, DOC or DOCX.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      clearFile();
      setFileError("File is too large. Maximum size is 2 MB.");
      return;
    }

    setFileError("");
    setFileName(file.name);
    setPreview(IMAGE_EXTENSIONS.includes(ext) ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setStatus("loading");
    setError("");

    const formData = new FormData(e.currentTarget);
    if (source) formData.append("source", source);

    try {
      const res = await fetch(endpoint, { method: "POST", body: formData });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || "Could not send your enquiry. Please try again.");
      }

      setStatus("success");
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const reset = () => {
    formRef.current?.reset();
    clearFile();
    setError("");
    setStatus("idle");
  };

  const content = (
    <div className={`qc ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="qc-title">{title}</h2>
      {description && <p className="qc-desc">{description}</p>}

      {status === "success" ? (
        <div className="qc-success" role="status" aria-live="polite">
          <p>{successMessage}</p>
          <button type="button" className="qc-link" onClick={reset}>
            Send another enquiry
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} className="qc-form">
          {/* Honeypot for bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="qc-honeypot"
          />

          <label className="qc-field" htmlFor={id("name")}>
            Full name
            <input
              id={id("name")}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
            />
          </label>

          <label className="qc-field" htmlFor={id("email")}>
            Email address
            <input
              id={id("email")}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={150}
            />
          </label>

          <label className="qc-field" htmlFor={id("type")}>
            I am enquiring as
            <select
              id={id("type")}
              name="enquiry_type"
              required
              defaultValue={defaultEnquiryType}
            >
              <option value="" disabled>
                Select an option
              </option>
              {ENQUIRY_TYPES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="qc-field" htmlFor={id("service")}>
            Service required
            <select
              id={id("service")}
              name="service"
              required
              defaultValue={defaultService}
            >
              <option value="" disabled>
                Select a service
              </option>
              {SERVICES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="qc-field qc-full" htmlFor={id("message")}>
            Tell us briefly about your requirements
            <textarea
              id={id("message")}
              name="message"
              required
              rows={5}
              maxLength={2000}
            />
          </label>

          {allowAttachment && (
            <div className="qc-full">
              <span className="qc-label">Attach a file (Optional)</span>

              <div className="qc-upload">
                <input
                  ref={fileRef}
                  id={id("file")}
                  type="file"
                  name="attachment"
                  accept={ACCEPT}
                  onChange={handleFileChange}
                  className="qc-file-input"
                />

                <label htmlFor={id("file")} className="qc-upload-label">
                  <Upload size={28} color="#B8924A" strokeWidth={2} />
                  <span>
                    <strong>Click to upload a file</strong>
                    <small>JPG, PNG, WEBP, PDF, DOC or DOCX (Max 2 MB)</small>
                  </span>
                </label>

                {fileName && (
                  <div className="qc-preview">
                    {preview ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={preview} alt="Selected file preview" />
                    ) : (
                      <div className="qc-doc-icon" aria-hidden="true">
                        <FileText size={28} color="#0F1F3D" />
                      </div>
                    )}

                    <div className="qc-preview-info">
                      <strong>{fileName}</strong>
                      <small>File selected</small>
                    </div>

                    <button
                      type="button"
                      onClick={clearFile}
                      className="qc-remove"
                      aria-label="Remove selected file"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              {fileError && (
                <p className="qc-error" role="alert">
                  {fileError}
                </p>
              )}
            </div>
          )}

          <div className="qc-full qc-actions">
            <button className="button-primary" type="submit" disabled={loading}>
              {loading ? "Sending..." : submitLabel}
            </button>

            {status === "error" && error && (
              <p className="qc-error" role="alert">
                {error}
              </p>
            )}
          </div>
        </form>
      )}

      <style jsx>{`
        .qc-title {
          margin: 0 0 10px;
        }
        .qc-desc {
          margin: 0 0 8px;
        }
        .qc-form {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          margin-top: 24px;
        }
        .qc-full {
          grid-column: 1 / -1;
        }
        .qc-field {
          display: block;
          min-width: 0;
        }
        .qc-label {
          display: block;
        }
        .qc-field input,
        .qc-field select,
        .qc-field textarea {
          display: block;
          width: 100%;
          padding: 12px;
          margin-top: 6px;
          border: 1px solid #ddd;
          border-radius: 6px;
          background: #fff;
          box-sizing: border-box;
          font: inherit;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .qc-field textarea {
          resize: vertical;
        }
        .qc-field input:focus-visible,
        .qc-field select:focus-visible,
        .qc-field textarea:focus-visible {
          outline: none;
          border-color: #b8924a;
          box-shadow: 0 0 0 3px rgba(184, 146, 74, 0.25);
        }

        /* Upload box */
        .qc-upload {
          margin-top: 8px;
          border: 1px dashed #b8924a;
          border-radius: 10px;
          padding: 16px;
          background: #fafafa;
        }
        .qc-file-input {
          position: absolute;
          width: 1px;
          height: 1px;
          opacity: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .qc-upload-label {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }
        .qc-file-input:focus-visible + .qc-upload-label {
          outline: 2px solid #b8924a;
          outline-offset: 4px;
          border-radius: 6px;
        }
        .qc-upload-label strong {
          display: block;
          color: #0f1f3d;
        }
        .qc-upload-label small {
          display: block;
          margin-top: 4px;
          font-size: 12px;
          color: #777;
        }
        .qc-preview {
          margin-top: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px;
          background: #fff;
          border: 1px solid #ddd;
          border-radius: 8px;
        }
        .qc-preview img,
        .qc-doc-icon {
          width: 65px;
          height: 65px;
          flex-shrink: 0;
          border-radius: 6px;
        }
        .qc-preview img {
          object-fit: cover;
        }
        .qc-doc-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f1f1f1;
        }
        .qc-preview-info {
          flex: 1;
          min-width: 0;
        }
        .qc-preview-info strong {
          display: block;
          font-size: 13px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .qc-preview-info small {
          color: green;
        }
        .qc-remove {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: #fee2e2;
          color: #dc2626;
          border-radius: 6px;
          padding: 8px;
          cursor: pointer;
        }
        .qc-remove:hover {
          background: #fecaca;
        }

        .qc-actions {
          display: grid;
          gap: 10px;
        }
        .qc-actions :global(button[type="submit"]:disabled) {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .qc-error {
          color: #dc2626;
          font-size: 14px;
          margin: 8px 0 0;
        }
        .qc-honeypot {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          opacity: 0;
        }
        .qc-success {
          margin-top: 24px;
        }
        .qc-link {
          background: none;
          border: 0;
          padding: 0;
          color: #b8924a;
          text-decoration: underline;
          cursor: pointer;
          font: inherit;
        }

        @media (max-width: 600px) {
          .qc-form {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );

  if (!asSection) return content;

  return (
    <section className="container" style={{ padding: "50px 0" }}>
      {content}
    </section>
  );
}