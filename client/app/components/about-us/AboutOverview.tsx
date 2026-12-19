"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import "../../styles/about-us/AboutOverview.scss";

type OverviewFact = {
  label: string;
  value: string;
};

type OverviewData = {
  eyebrow: string;
  title: string;
  description: string;
  facts: OverviewFact[];
  image: string;
  imageAlt: string;
};

export default function AboutOverview() {
  const [overview, setOverview] = useState<OverviewData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/data/about-us/about-overview.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load about overview");
        return response.json();
      })
      .then((data: OverviewData) => {
        if (active) setOverview(data);
      })
      .catch(() => {
        if (active) setOverview(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!overview) return null;

  return (
    <section className="about-overview" id="company-overview">
      <div className="about-overview-inner max-w-screen">
        <div className="about-overview-copy">
          <p className="about-overview-eyebrow">{overview.eyebrow}</p>
          <h2>{overview.title}</h2>
          <p className="about-overview-description">{overview.description}</p>

          <div className="about-overview-facts">
            {overview.facts.map((fact) => (
              <div className="about-overview-fact" key={fact.label}>
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="about-overview-image">
          <Image
            alt={overview.imageAlt}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            src={overview.image}
          />
        </div>
      </div>
    </section>
  );
}
