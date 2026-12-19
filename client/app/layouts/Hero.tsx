"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import "../styles/layout/Hero.scss";
import AtomPattern, { type PatternName } from "../components/common/AtomPattern";

type HeroData = {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  title?: string;
  heroTitle?: string;
  description: string;
  moleculeIcon?: string;
  visualLabel?: string;
  pattern?: PatternName;
};

type HeroProps = {
  dataUrl?: string;
};

export default function Hero({ dataUrl = "/data/about-us/about-us.json" }: HeroProps) {
  const [hero, setHero] = useState<HeroData | null>(null);

  useEffect(() => {
    let active = true;

    fetch(dataUrl)
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load hero");
        return response.json();
      })
      .then((data: HeroData) => {
        if (active) setHero(data);
      })
      .catch(() => {
        if (active) setHero(null);
      });

    return () => {
      active = false;
    };
  }, [dataUrl]);

  if (!hero) return null;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner max-w-screen">
        <nav className="hero-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">{hero.breadcrumbHome}</Link>
          <span aria-hidden="true">/</span>
          <span>{hero.breadcrumbCurrent}</span>
        </nav>

        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">{hero.heroTitle ?? hero.title}</h1>
            <p className="hero-description">{hero.description}</p>
          </div>

          {hero.visualLabel && (
            <div className="hero-visual" aria-hidden="true">
              <a className="button button-primary p-3" href="/get-quotes">{hero.visualLabel}</a>
            </div>
          )}
        </div>
      </div>
      {/* atoms pattern – always running */}
      {hero.pattern && (
        <div className="hero-atoms" aria-hidden="true">
          <AtomPattern name={hero.pattern} float={true} />
        </div>
      )}
    </section>
  );
}
