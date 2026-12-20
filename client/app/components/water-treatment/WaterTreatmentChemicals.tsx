"use client";

import { useEffect, useState } from "react";
import FeaturedCard, { FeaturedCardData } from "../../layouts/FeaturedCard";
import "../../styles/water-treatment/WaterTreatmentChemicals.scss";

type CatalogueProduct = {
  name: string;
  category: string;
  formula: string;
  form: string;
  description: string;
  image: string;
};

type SectionData = {
  eyebrow: string;
  title: string;
  description: string;
  names: string[];
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function WaterTreatmentChemicals() {
  const [section, setSection] = useState<SectionData | null>(null);
  const [cards, setCards] = useState<FeaturedCardData[]>([]);

  useEffect(() => {
    let active = true;

    Promise.all([
      fetch("/data/water-treatment/water-treatment-chemicals.json"),
      fetch("/data/products/products-catalogue.json"),
    ])
      .then(async ([sectionResponse, catalogueResponse]) => {
        if (!sectionResponse.ok || !catalogueResponse.ok) {
          throw new Error("Unable to load water treatment chemicals");
        }

        const [sectionData, catalogueData] = await Promise.all([
          sectionResponse.json() as Promise<SectionData>,
          catalogueResponse.json() as Promise<{ products: CatalogueProduct[] }>,
        ]);

        if (active) {
          setSection(sectionData);
          setCards(
            sectionData.names
              .map((name) => catalogueData.products.find((product) => product.name === name))
              .filter((product): product is CatalogueProduct => Boolean(product))
              .slice(0, 5)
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
    <section
      className="water-treatment-chemicals"
      id="water-treatment-chemicals"
      aria-labelledby="water-treatment-chemicals-title"
    >
      <div className="water-treatment-chemicals-inner max-w-screen">
        <header>
          <p>{section.eyebrow}</p>
          <h2 id="water-treatment-chemicals-title">{section.title}</h2>
          <p className="water-treatment-chemicals-description">{section.description}</p>
        </header>

        <div className="water-treatment-chemicals-grid">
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
