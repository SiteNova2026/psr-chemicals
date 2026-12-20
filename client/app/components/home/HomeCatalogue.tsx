"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/home/HomeCatalogue.scss";
import AtomPattern from "../../components/common/AtomPattern";

type CatalogueProduct = {
  number: string;
  name: string;
  formula: string;
  form: string;
  href: string;
};

type CatalogueCategory = {
  number: string;
  count: number;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  products: CatalogueProduct[];
};

type CatalogueData = {
  eyebrow: string;
  title: string;
  description: string;
  browseLabel: string;
  browseHref: string;
  arrowIcon: string;
  moleculeIcon: string;
  exploreLabel: string;
  categories: CatalogueCategory[];
};

export default function HomeCatalogue() {
  const [catalogue, setCatalogue] = useState<CatalogueData | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-catalogue.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load catalogue");
        return response.json();
      })
      .then((data: CatalogueData) => {
        if (active) setCatalogue(data);
      })
      .catch(() => {
        if (active) setCatalogue(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!catalogue) return null;

  const activeCategory =
    catalogue.categories[activeIndex] ?? catalogue.categories[0];

  return (
    <section className="home-catalogue" id="catalogue">
      <div className="home-catalogue-inner max-w-screen">
        <header className="home-catalogue-header fade-in-bottom" data-scroll-animate data-scroll-delay="200">
          <div>
            <p>{catalogue.eyebrow}</p>
            <h2>{catalogue.title}</h2>
            <span>{catalogue.description}</span>
          </div>
          <Link
            className="button button-secondary home-catalogue-browse"
            href={catalogue.browseHref}
          >
            {catalogue.browseLabel}
            <Image
              alt=""
              aria-hidden="true"
              height={16}
              src={catalogue.arrowIcon}
              width={16}
            />
          </Link>
        </header>

        <div className="home-catalogue-layout">
          <div
            className="home-catalogue-categories"
            role="tablist"
            aria-label={catalogue.title}
          >
            {catalogue.categories.map((category, index) => (
              <button
                aria-selected={activeIndex === index}
                className={`home-catalogue-category${activeIndex === index ? " is-active" : ""}`}
                key={category.number}
                onClick={() => setActiveIndex(index)}
                role="tab"
                type="button"
              >
                <span>
                  Category {category.number} · {category.count} Products
                </span>
                <strong>{category.name}</strong>
                <small>{category.description}</small>
                <Image
                  alt=""
                  aria-hidden="true"
                  height={16}
                  src={catalogue.arrowIcon}
                  width={16}
                />
              </button>
            ))}
          </div>

          <div className="home-catalogue-feature">
            <div className="home-catalogue-feature-heading">
              <div className="home-catalogue-feature-image">
                <Image
                  alt={activeCategory.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 230px"
                  src={activeCategory.image}
                />
              </div>
              <div className="home-catalogue-feature-copy">
                <p>Category {activeCategory.number}</p>
                <h3>{activeCategory.name}</h3>
                <span>{activeCategory.description}</span>
              </div>
            </div>
            <div className="home-catalogue-atom hidden lg:block " aria-hidden="true">
              <AtomPattern name="benzene" />
            </div>


            <div className="home-catalogue-products">
              {activeCategory.products.map((product) => (
                <Link
                  className="home-catalogue-product"
                  href={product.href}
                  key={product.number}
                >
                  <span className="home-catalogue-product-number">
                    {product.number}
                  </span>
                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.formula}</small>
                  </span>

                  <span className="home-catalogue-product-form">
                    {product.form}
                  </span>
                  <b>Get Quote</b>
                </Link>
              ))}
            </div>

            <Link
              className="button button-secondary home-catalogue-explore"
              href={activeCategory.href}
            >
              {catalogue.exploreLabel} ({activeCategory.count})
              <Image
                alt=""
                aria-hidden="true"
                height={16}
                src={catalogue.arrowIcon}
                width={16}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
