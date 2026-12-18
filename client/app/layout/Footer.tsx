import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand-block">
          <span className="footer-eyebrow">PSR CHEMICALS</span>
          <p>Reliable chemistry for the industries that keep us moving.</p>
        </div>
        <div className="footer-navigation">
          <span className="footer-label">Explore</span>
          <Link href="#about">About us</Link>
          <Link href="#products">Products</Link>
          <Link href="#industries">Industries we serve</Link>
        </div>
        <div className="footer-navigation">
          <span className="footer-label">Get in touch</span>
          <Link href="mailto:info@psrchemicals.com">info@psrchemicals.com</Link>
          <Link href="#contact">Contact our team</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PSR Chemicals</span>
        <span>Quality in every solution.</span>
      </div>
    </footer>
  );
}