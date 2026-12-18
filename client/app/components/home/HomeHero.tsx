"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/home/HomeHero.scss";

const chemicals = [
  {
    label: "HCl",
    value: "HCl",
    category: "Acids · Liquid",
    name: "Hydrochloric Acid",
    image: "/images/chemical.jpg",
    href: "/products/acids",
  },
  {
    label: "NaOH",
    value: "NaOH",
    category: "Alkalis & Industrial Chemicals · Solid Flakes",
    name: "Caustic Soda Flakes",
    image: "/images/flakes.jpg",
    href: "/products/alkalis-industrial-chemicals",
  },
  {
    label: "FeCl₃",
    value: "FeCl₃",
    category: "Treatment & Conditioning Chemicals · Dark Liquid",
    name: "Ferric Chloride",
    image: "/images/division-02.jpg",
    href: "/products/treatment-conditioning-chemicals",
  },
  {
    label: "Al₂(OH)nCl₃n",
    value: "Al₂(OH)nCl₃n",
    category: "Treatment & Conditioning Chemicals · Powder",
    name: "Poly Aluminium Chloride",
    image: "/images/chemical.jpg",
    href: "/products/treatment-conditioning-chemicals",
  },
  {
    label: "RO Blend",
    value: "RO Blend",
    category: "Treatment & Conditioning Chemicals · Liquid",
    name: "RO Antiscalant",
    image: "/images/solution.jpg",
    href: "/products/treatment-conditioning-chemicals",
  },
  {
    label: "H₂O₂",
    value: "H₂O₂",
    category: "Speciality & Supporting Chemicals · Clear Liquid",
    name: "Hydrogen Peroxide",
    image: "/images/solution.jpg",
    href: "/products/speciality-supporting-chemicals",
  },
];

const categories = [
  { number: "01", count: "5", name: "Acids", href: "/products#acids" },
  {
    number: "02",
    count: "5",
    name: "Alkalis & Industrial",
    href: "/products/alkalis-industrial-chemicals",
  },
  {
    number: "03",
    count: "5",
    name: "Treatment Chemicals",
    href: "/products/treatment-conditioning-chemicals",
  },
  {
    number: "04",
    count: "3",
    name: "Speciality & Supporting",
    href: "/products/speciality-supporting-chemicals",
  },
];

export default function HomeHero() {
  const [activeChemical, setActiveChemical] = useState("Al₂(OH)nCl₃n");
  const activeProduct = chemicals.find((chemical) => chemical.value === activeChemical) ?? chemicals[3];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const activeIndex = chemicals.findIndex((chemical) => chemical.value === activeChemical);
      const nextIndex = (activeIndex + 1) % chemicals.length;
      setActiveChemical(chemicals[nextIndex].value);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [activeChemical]);

  return (
    <section className="home-hero" id="home">
      <div className="home-hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">YOUR COMPLETE CHEMICAL SUPPLY PARTNER</p>
          <h1>Chemical Supply Solutions That Keep Industries Moving.</h1>
          <p className="hero-description">
            From essential industrial chemicals to water treatment solutions,
            PSR Chemicals offers a range of products for diverse business
            requirements.
          </p>

          <div className="hero-actions">
            <Link className="hero-primary-button" href="/products">
              Explore Our Products
              <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
            </Link>
            <Link className="hero-secondary-button" href="/get-quotes">
              Request a Quote
            </Link>
          </div>

          <div className="hero-facts">
            <span><strong>18</strong> Industrial &amp; Water Chemicals</span>
            <span>Established 2022</span>
            <span>North Korattur, Chennai</span>
          </div>
        </div>

        <div className="hero-media">
          <Image
            alt="Industrial chemical processing facility"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            src="/images/home-hero.jpg"
          />

          <div className="hero-product-card">
            <div className="hero-product-progress" aria-hidden="true">
              <span key={activeChemical} />
            </div>
            <div className="hero-chemical-strip" role="tablist" aria-label="Chemical products">
              {chemicals.map((chemical) => (
                <button
                  aria-selected={activeChemical === chemical.value}
                  className="hero-chemical-tab"
                  key={chemical.value}
                  onClick={() => setActiveChemical(chemical.value)}
                  role="tab"
                  type="button"
                >
                  {chemical.label}
                </button>
              ))}
            </div>
            <div className="hero-product-body">
              <div className="hero-product-image">
                <Image
                  alt={activeProduct.name}
                  height={64}
                  src={activeProduct.image}
                  width={64}
                />
              </div>
              <div className="hero-product-copy">
                <span>{activeProduct.category}</span>
                <strong>{activeProduct.name}</strong>
              </div>
              <div className="hero-product-actions">
                <Link href={activeProduct.href}>
                  Details
                  <Image alt="" aria-hidden="true" height={14} src="/svg/right-arrow.svg" width={14} />
                </Link>
                <Link className="hero-product-quote" href="/get-quotes">Get Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-categories">
        {categories.map((category) => (
          <Link className="hero-category" href={category.href} key={category.number}>
            <span className="hero-category-meta">
              {category.number} <i /> <b>{category.count} Products</b>
              <em aria-hidden="true">
                <Image alt="" height={14} src="/svg/Vector.svg" width={14} />
              </em>
            </span>
            <strong>{category.name}</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}
