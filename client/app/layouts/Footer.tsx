import Image from "next/image";
import Link from "next/link";
import "../styles/layout/Footer.scss";
import AtomPattern, { lightOnDark } from "../components/common/AtomPattern";

export default function Footer() {
  return (
    <footer className="site-footer " id="contact">
      <div className="footer-main max-w-screen">
        <div className="footer-brand-column">
          <Link aria-label="PSR Chemicals home" className="footer-brand" href="/">
            <Image
              alt="PSR Chemicals"
              height={84}
              priority
              src="/images/logo.png"
              width={126}
            />
          </Link>
          <p className="footer-description">
            PSR Chemicals provides industrial bulk chemicals and process treatment
            chemicals to support diverse business and operational requirements.
          </p>
          <p className="footer-established">
            Established 2022 · Your Complete Chemical Supply Partner.
          </p>
        </div>

        <div className="footer-column footer-navigation">
          <h3>Navigation</h3>
          <Link href="/">Home</Link>
          <Link href="/about-us">About Us</Link>
          <Link href="/products">All Products</Link>
          <Link href="/industries-we-serve">Industries We Serve</Link>
          <Link href="/water-treatment">Water Treatment</Link>
          <Link href="/contact-us">Contact Us</Link>
        </div>

        <div className="footer-column footer-products">
          <h3>Product Categories</h3>
          <Link href="/products?category=Acids">Acids</Link>
          <Link href="/products?category=Alkalis%20%26%20Industrial%20Chemicals">Alkalis &amp; Industrial Chemicals</Link>
          <Link href="/products?category=Treatment%20%26%20Conditioning%20Chemicals">Treatment &amp; Conditioning Chemicals</Link>
          <Link href="/products?category=Speciality%20%26%20Supporting%20Chemicals">Speciality &amp; Supporting Chemicals</Link>
          <h3 className="footer-subheading">Business Divisions</h3>
          <Link href="/industries-we-serve">Industrial Chemicals</Link>
          <Link href="/water-treatment">Water Treatment Chemicals</Link>
        </div>

        <div className="footer-column footer-office">
          <h3>Office &amp; Enquiries</h3>
          <div className="footer-address">
            <span className="location-icon" aria-hidden="true" />
            <address className="hidden lg:block">
              10/2, Nammalvar Nagar,<br />
              Balaji Nagar Extn,<br />
              North Korattur,<br />
              Chennai - 600076.
            </address>
             <address className="block lg:hidden">
              10/2, Nammalvar Nagar,
              Balaji Nagar Extn,
              North Korattur,
              Chennai - 600076.
            </address>
          </div>
          <p>Business Phone: Available upon contact configuration</p>
          <p>Email: Submit enquiries online via <Link href="/contact-us">Contact / Quote</Link></p>
          <Link className="button button-primary footer-quote-button" href="/get-quotes">
            Request a Quote
            <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
          </Link>
        </div>
      </div>

      <hr className="footer-divider footer-divider-bottom max-w-screen" />
      <div className="footer-bottom max-w-screen">
        <span>© 2022–2026 PSR Chemicals. All rights reserved.</span>
        <span>North Korattur, Chennai – 600076</span>
      </div>
      <div className="footer-atoms hidden lg:block" aria-hidden="true">
        <AtomPattern name="naphthalene" colors={lightOnDark} />
      </div>
  
    </footer>
  );
}