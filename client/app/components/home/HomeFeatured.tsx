"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import FeaturedCard, { FeaturedCardData } from "../../layouts/FeaturedCard";
import "../../styles/home/HomeFeatured.scss";

type FeaturedData = {
  eyebrow: string;
  title: string;
  browseLabel: string;
  browseHref: string;
  arrowIcon: string;
  detailsLabel: string;
  quoteLabel: string;
  quoteHref: string;
};

type CatalogueProduct = {
  name: string;
  category: string;
  formula: string;
  form: string;
  description: string;
  image: string;
};

type CatalogueData = {
  products: CatalogueProduct[];
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function HomeFeatured() {
  const [featured, setFeatured] = useState<FeaturedData | null>(null);
  const [cards, setCards] = useState<FeaturedCardData[]>([]);

  useEffect(() => {
    let active = true;

    Promise.all([
      fetch("/data/home/home-featured.json"),
      fetch("/data/products/products-catalogue.json"),
    ])
      .then(async ([featuredResponse, catalogueResponse]) => {
        if (!featuredResponse.ok || !catalogueResponse.ok) {
          throw new Error("Unable to load featured chemicals");
        }

        const [featuredData, catalogueData] = await Promise.all([
          featuredResponse.json() as Promise<FeaturedData>,
          catalogueResponse.json() as Promise<CatalogueData>,
        ]);

        if (active) {
          setFeatured(featuredData);
          setCards(
            catalogueData.products.slice(0, 6).map((product) => ({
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
          setFeatured(null);
          setCards([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (!featured) return null;

  return (
    <section className="home-featured" id="featured-chemicals">
      <div className="home-featured-inner max-w-screen">
        <header className="home-featured-header fade-in-bottom" data-scroll-animate data-scroll-delay="200">
          <div>
            <p>{featured.eyebrow}</p>
            <h2>{featured.title}</h2>
          </div>
          <Link
            className="button button-secondary home-featured-browse"
            href={featured.browseHref}
          >
            {featured.browseLabel}
            <Image
              alt=""
              aria-hidden="true"
              height={16}
              src={featured.arrowIcon}
              width={16}
            />
          </Link>
        </header>

        <div className="home-featured-grid">
          {cards.map((card) => (
            <FeaturedCard
              arrowIcon={featured.arrowIcon}
              card={card}
              detailsLabel={featured.detailsLabel}
              key={card.name}
              quoteHref={featured.quoteHref}
              quoteLabel={featured.quoteLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
