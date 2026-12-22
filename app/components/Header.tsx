import Link from "next/link";

export default function Header() {
  return (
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
          <Link href="/blog">Blog</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/#practice">Practice Areas</Link>
          <Link href="/#attorneys">For Attorneys</Link>
        </nav>

        <Link href="/#contact" className="nav-cta">
          Contact Us
        </Link>
      </div>
    </header>
  );
}