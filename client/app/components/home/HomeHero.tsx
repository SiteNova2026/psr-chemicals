"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/home/HomeHero.scss";
import AtomPattern, { lightOnDark, softOnLight } from "../common/AtomPattern";


type HeroChemical = {
  label: string;
  value: string;
  category: string;
  name: string;
  image: string;
  href: string;
};

type HeroData = {
  eyebrow: string;
  title: string;
  description: string;
  media: string;
  mediaAlt: string;
  productsHref: string;
  productsButton: string;
  quoteHref: string;
  quoteButton: string;
  arrowIcon: string;
  detailsButton: string;
  quoteCardButton: string;
  chemicalTabLabel: string;
  facts: Array<{ value?: string; label: string }>;
  chemicals: HeroChemical[];
  initialChemical: string;
  rotationInterval: number;
  categories: Array<{ number: string; count: string; name: string; href: string }>;
  categoryIcon: string;
  productsLabel: string;
};

export default function HomeHero() {
  const [hero, setHero] = useState<HeroData | null>(null);
  const [activeChemical, setActiveChemical] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-hero.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load home hero");
        return response.json();
      })
      .then((data: HeroData) => {
        if (active) {
          setHero(data);
          setActiveChemical(data.initialChemical);
        }
      })
      .catch(() => {
        if (active) setHero(null);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hero) return;

    const timer = window.setTimeout(() => {
      const activeIndex = hero.chemicals.findIndex((chemical) => chemical.value === activeChemical);
      const nextIndex = activeIndex >= 0 ? (activeIndex + 1) % hero.chemicals.length : 0;
      setActiveChemical(hero.chemicals[nextIndex]?.value ?? "");
    }, hero.rotationInterval);

    return () => window.clearTimeout(timer);
  }, [activeChemical, hero]);

  if (!hero) return null;

  const activeProduct = hero.chemicals.find((chemical) => chemical.value === activeChemical) ?? hero.chemicals[0];

  return (
    <section className="home-hero" id="home">
      <div className="home-hero-inner max-w-screen">
        <div className="hero-copy">
          <div className="hero-copy-atoms" aria-hidden="true">
            <AtomPattern name="diagonal" colors={softOnLight}  />
          </div>
          <p className="hero-eyebrow">{hero.eyebrow}</p>
          <h1>{hero.title}</h1>
          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <Link className="button button-primary hero-primary-button" href={hero.productsHref}>
              {hero.productsButton}
              <Image alt="" aria-hidden="true" height={16} src={hero.arrowIcon} width={16} />
            </Link>
            <Link className="button button-secondary hero-secondary-button" href={hero.quoteHref}>
              {hero.quoteButton}
            </Link>
          </div>

          <div className="hero-facts">
            {hero.facts.map((fact) => (
              <span key={fact.label}>
                {fact.value ? <><strong>{fact.value}</strong> </> : null}
                {fact.label}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-media">
          <Image
            alt={hero.mediaAlt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            src={hero.media}
          />
          <div className="hero-media-atoms" aria-hidden="true">
        <AtomPattern name="hexagonShort" colors={lightOnDark} />
          </div> 
           <div className="hero-media-branch hidden lg:block" aria-hidden="true">
        <AtomPattern name="hexagonShort" colors={softOnLight} />
        </div>

          <div className="hero-product-card">
            <div className="hero-product-progress" aria-hidden="true">
              <span key={activeChemical} />
            </div>
            <div className="hero-chemical-strip" role="tablist" aria-label={hero.chemicalTabLabel}>
              {hero.chemicals.map((chemical) => (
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
              <div className="hero-product-actions button-secondary">
                <Link href={activeProduct.href}>
                  {hero.detailsButton}
                  <Image alt="" aria-hidden="true" height={14} src={hero.arrowIcon} width={14} />
                </Link>
                <Link className="hero-product-quote" href={hero.quoteHref}>{hero.quoteCardButton}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-categories max-w-screen">
        {hero.categories.map((category) => (
          <Link className="hero-category" href={category.href} key={category.number}>
            <span className="hero-category-meta">
              {category.number} <i /> <b>{category.count} {hero.productsLabel}</b>
              <em aria-hidden="true">
                <Image alt="" height={14} src={hero.categoryIcon} width={14} />
              </em>
            </span>
            <strong>{category.name}</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}
