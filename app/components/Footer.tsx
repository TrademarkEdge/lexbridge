import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <Link href="/" className="brand" style={{ color: "white" }}>
          LEXBRIDGE
          <span>EVALUATIONS</span>
        </Link>

        <p>Immigration Research & Professional Support</p>

        <p>
          <a href="mailto:info@lexbridgeevaluations.com">
            info@lexbridgeevaluations.com
          </a>
        </p>

        <p>
          © {new Date().getFullYear()} LexBridge Evaluations.
          All rights reserved.
        </p>

        <small>
          LexBridge Evaluations is a professional support provider,
          not a US law firm. Legal advice, strategy and filing remain
          the responsibility of qualified legal counsel.
        </small>
      </div>
    </footer>
  );
}