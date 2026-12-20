import Image from "next/image";
import Link from "next/link";
import AtomPattern, { lightOnDark } from "../components/common/AtomPattern";
import "../styles/layout/AboutCta.scss";

export default function AboutCta() {
  return (
    <section className="about-cta" aria-labelledby="about-cta-title">
      <div className="about-cta-inner max-w-screen">
        <div className="about-cta-copy">
          <p>05. Contact and Business Enquiries</p>
          <h2 id="about-cta-title">
            Connect With PSR Chemicals for Supply Enquiries
          </h2>
          <div className="about-cta-address">
            <Image
              alt=""
              aria-hidden="true"
              height={20}
              src="/svg/location.svg"
              width={20}
            />
            <span>
              10/2, Nammalvar Nagar, Balaji Nagar Extn, North Korattur, Chennai - 600076.
            </span>
          </div>
        </div>

        <div className="about-cta-actions">
          <Link className="about-cta-primary" href="/get-quotes">
            Request a Quote
            <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
          </Link>
          <Link className="about-cta-secondary" href="/contact-us">
            Contact Us
          </Link>
        </div>
      </div>

      <div className="about-cta-atoms hidden lg:block" aria-hidden="true">
        <AtomPattern name="hexagonShort" colors={lightOnDark}  />
      </div>
    </section>
  );
}
