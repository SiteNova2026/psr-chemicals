import Image from "next/image";
import Link from "next/link";
import "../../styles/home/HomeAbout.scss";

export default function HomeAbout() {
  return (
    <section className="home-about" id="about">
      <div className="home-about-inner">
        <div className="home-about-image">
          <Image
            alt="PSR Chemicals warehouse and industrial supply facility"
            fill
            sizes="(max-width: 900px) 100vw, 44vw"
            src="/images/about-us.jpg"
          />
        </div>

        <div className="home-about-copy">
          <p className="home-about-eyebrow">ABOUT PSR CHEMICALS</p>
          <h2>Supporting Industry Through Reliable Chemical Supply.</h2>
          <p className="home-about-description">
            Established in 2022, PSR Chemicals is a Chennai-based chemical
            supplier focused on industrial bulk chemicals and water treatment
            chemicals. We offer a diverse product range to support different
            industrial and operational requirements.
          </p>

          <div className="home-about-facts">
            <div>
              <span>Founded</span>
              <strong>Established in 2022</strong>
            </div>
            <div>
              <span>Core Focus</span>
              <strong>Industrial Chemical Supply</strong>
            </div>
            <div>
              <span>Specialized Range</span>
              <strong>Water Treatment Chemicals</strong>
            </div>
          </div>

          <Link className="home-about-link" href="/about-us">
            Discover PSR Chemicals
            <Image
              alt=""
              aria-hidden="true"
              height={14}
              src="/svg/right-arrow.svg"
              width={14}
              
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
