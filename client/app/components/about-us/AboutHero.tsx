"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/about-us/AboutHero.scss";

type AboutHeroData = {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  title: string;
  description: string;
  moleculeIcon: string;
};

export default function AboutHero() {
  const [hero, setHero] = useState<AboutHeroData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/data/about-us.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load about hero");
        return response.json();
      })
      .then((data: AboutHeroData) => {
        if (active) setHero(data);
      })
      .catch(() => {
        if (active) setHero(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!hero) return null;

  return (
    <section className="about-hero" aria-labelledby="about-hero-title">
      <div className="about-hero-inner max-w-screen">
        <nav className="about-hero-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">{hero.breadcrumbHome}</Link>
          <span aria-hidden="true">/</span>
          <span>{hero.breadcrumbCurrent}</span>
        </nav>

        <div className="about-hero-layout">
          <div className="about-hero-copy">
            <p className="about-hero-eyebrow">{hero.eyebrow}</p>
            <h1 id="about-hero-title">{hero.title}</h1>
            <p className="about-hero-description">{hero.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
