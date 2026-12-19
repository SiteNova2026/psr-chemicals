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
  cards: FeaturedCardData[];
};

export default function HomeFeatured() {
  const [featured, setFeatured] = useState<FeaturedData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-featured.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load featured chemicals");
        return response.json();
      })
      .then((data: FeaturedData) => {
        if (active) setFeatured(data);
      })
      .catch(() => {
        if (active) setFeatured(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!featured) return null;

  return (
    <section className="home-featured" id="featured-chemicals">
      <div className="home-featured-inner max-w-screen">
        <header className="home-featured-header">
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
          {featured.cards.map((card) => (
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
