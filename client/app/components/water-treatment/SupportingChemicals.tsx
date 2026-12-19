"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FeaturedCard, { FeaturedCardData } from "../../layouts/FeaturedCard";
import "../../styles/water-treatment/SupportingChemicals.scss";

type CatalogueProduct = {
  name: string;
  category: string;
  formula: string;
  form: string;
  description: string;
  image: string;
};

type SupportingData = {
  eyebrow: string;
  title: string;
  description: string;
  browseLabel: string;
  browseHref: string;
  names: string[];
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function SupportingChemicals() {
  const [section, setSection] = useState<SupportingData | null>(null);
  const [cards, setCards] = useState<FeaturedCardData[]>([]);

  useEffect(() => {
    let active = true;

    Promise.all([
      fetch("/data/water-treatment/supporting-chemicals.json"),
      fetch("/data/products/products-catalogue.json"),
    ])
      .then(async ([sectionResponse, catalogueResponse]) => {
        if (!sectionResponse.ok || !catalogueResponse.ok) {
          throw new Error("Unable to load supporting chemicals");
        }

        const [sectionData, catalogueData] = await Promise.all([
          sectionResponse.json() as Promise<SupportingData>,
          catalogueResponse.json() as Promise<{ products: CatalogueProduct[] }>,
        ]);

        if (active) {
          setSection(sectionData);
          setCards(
            sectionData.names
              .map((name) => catalogueData.products.find((product) => product.name === name))
              .filter((product): product is CatalogueProduct => Boolean(product))
              .slice(0, 9)
              .map((product) => ({
                category: product.category,
                formula: product.formula,
                name: product.name,
                type: product.form,
                description: product.description,
                image: product.image,
                imageAlt: product.name,
                href: `/products/${slugify(product.name)}`,
              })),
          );
        }
      })
      .catch(() => {
        if (active) {
          setSection(null);
          setCards([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (!section) return null;

  return (
    <section className="supporting-chemicals" aria-labelledby="supporting-chemicals-title">
      <div className="supporting-chemicals-inner max-w-screen">
        <header>
          <div>
            <p>{section.eyebrow}</p>
            <h2 id="supporting-chemicals-title">{section.title}</h2>
            <p className="supporting-chemicals-description">{section.description}</p>
          </div>
          <Link href={section.browseHref}>{section.browseLabel}</Link>
        </header>

        <div className="supporting-chemicals-grid">
          {cards.map((card) => (
            <FeaturedCard
              arrowIcon="/svg/right-arrow.svg"
              card={card}
              detailsLabel="View Details"
              key={card.name}
              quoteHref="/get-quotes"
              quoteLabel="Get Quote"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
