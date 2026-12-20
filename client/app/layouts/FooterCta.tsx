import Image from "next/image";
import Link from "next/link";
import "../styles/layout/FooterCta.scss";
import AtomPattern, { lightOnDark } from "../components/common/AtomPattern";

export default function FooterCta() {
  return (
    <section className="footer-cta" aria-labelledby="footer-cta-title">
      <div className="footer-cta-inner max-w-screen">
        <div className="footer-cta-copy">
          <h2 id="footer-cta-title">Looking for the Right Chemical Supply?</h2>
          <p>Share your product requirements with us. Our team can assist with your enquiry.</p>
        </div>

        <div className="footer-cta-actions">
          <Link className="footer-cta-primary" href="/get-quotes">
            Request a Quote
            <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
          </Link>
          <Link className="footer-cta-secondary" href="/products">
            Explore Products
            <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
          </Link>
        </div>
      </div>
      <div className="footer-cta-atom hidden lg:block" aria-hidden="true">
        <AtomPattern name="hexagonShort" colors={lightOnDark}  />
      </div>
    </section>
  );
}
