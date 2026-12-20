"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/home/HomeDivisions.scss";
import AtomPattern, { lightOnDark } from "../common/AtomPattern";

type Division = {
  eyebrow: string;
  title: string;
  description: string;
  chemicals: string;
  image: string;
  imageAlt: string;
  href: string;
  button: string;
  layout: "content-left" | "image-left";
};

type DivisionsData = {
  eyebrow: string;
  title: string;
  arrowIcon: string;
  items: Division[];
};

export default function HomeDivisions() {
  const [divisions, setDivisions] = useState<DivisionsData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-divisions.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load business divisions");
        return response.json();
      })
      .then((data: DivisionsData) => {
        if (active) setDivisions(data);
      })
      .catch(() => {
        if (active) setDivisions(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!divisions) return null;

  return (
    <section className="home-divisions" id="business-divisions">
      <div className="home-divisions-inner max-w-screen">
        <div className="home-divisions-heading fade-in-bottom" data-scroll-animate data-scroll-delay="200">
          <p>{divisions.eyebrow}</p>
          <h2>{divisions.title}</h2>
        </div>

        <div className="home-divisions-list">
          {divisions.items.map((division) => (
            <article
              className={`home-division home-division-${division.layout}  fade-in-bottom`}
              key={division.eyebrow} data-scroll-animate data-scroll-delay="200"
            >
              {division.layout === "content-left" ? (
                <>
                  <div className="home-division-content">
                    <p className="home-division-eyebrow">{division.eyebrow}</p>
                    <h3>{division.title}</h3>
                    <p className="home-division-description">{division.description}</p>
                    <p className="home-division-chemicals">{division.chemicals}</p>
                    <Link className="button button-secondary home-division-link" href={division.href}>
                      {division.button}
                      <Image
                        alt=""
                        aria-hidden="true"
                        height={16}
                        src={divisions.arrowIcon}
                        width={16}
                      />
                    </Link>
                    <div className="home-division-atoms fade-in-bottom  hidden lg:block" aria-hidden="true" data-scroll-delay="200">
                      <AtomPattern name="hexagonShort" colors={lightOnDark} startDelay={500} />
                    </div>
                  </div>
                  <div className="home-division-image">
                    <Image
                      alt={division.imageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      src={division.image}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="home-division-image">
                    <Image
                      alt={division.imageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 62vw"
                      src={division.image}
                    />
                  </div>
                  <div className="home-division-content">
                    <p className="home-division-eyebrow">{division.eyebrow}</p>
                    <h3>{division.title}</h3>
                    <p className="home-division-description">{division.description}</p>
                    <p className="home-division-chemicals">{division.chemicals}</p>
                    <Link className="button button-primary home-division-link" href={division.href}>
                      {division.button}
                      <Image
                        alt=""
                        aria-hidden="true"
                        height={16}
                        src={divisions.arrowIcon}
                        width={16}
                      />
                    </Link>
                    
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
