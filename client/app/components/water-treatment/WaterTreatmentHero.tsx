import Image from "next/image";
import Link from "next/link";
import AtomPattern, { softOnLight } from "../common/AtomPattern";
import "../../styles/water-treatment/WaterTreatmentHero.scss";

export default function WaterTreatmentHero() {
    return (
        <section className="water-treatment-hero" aria-labelledby="water-treatment-hero-title">
            <div className="water-treatment-hero-inner max-w-screen">
                <nav className="water-treatment-breadcrumb" aria-label="Breadcrumb">
                    <Link href="/">Home</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Water Treatment</span>
                </nav>

                <div className="water-treatment-hero-content">
                    <div className="water-treatment-hero-copy">
                        <p className="water-treatment-hero-eyebrow">Water Treatment Division</p>
                        <h1 id="water-treatment-hero-title">Water Treatment Chemical Solutions.</h1>
                        <p className="water-treatment-hero-description">
                            Explore our range of chemicals used in water treatment and related industrial water management processes.
                        </p>
                        <div className="water-treatment-hero-actions">
                            <Link className="water-treatment-hero-primary" href="/get-quotes">
                                Request Water Treatment Quote
                                <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
                            </Link>
                            <Link className="water-treatment-hero-secondary" href="#water-treatment-chemicals">
                                Filter RO Chemicals
                            </Link>
                        </div>
                    </div>

                    <div className="water-treatment-hero-media">
                        <Image
                            alt="Reverse osmosis water treatment equipment in an industrial facility"
                            fill
                            priority
                            sizes="(max-width: 760px) 100vw, 50vw"
                            src="/images/division-02.jpg"
                        />
                    </div>
                </div>
            </div>

            <div className="water-treatment-hero-atoms hidden lg:block" aria-hidden="true">
                <AtomPattern name="hexagonShort"  />
            </div>
        </section>
    );
}