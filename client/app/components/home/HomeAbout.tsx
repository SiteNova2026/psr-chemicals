"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/home/HomeAbout.scss";

type AboutData = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  facts: Array<{ label: string; value: string }>;
  href: string;
  button: string;
  arrowIcon: string;
};

export default function HomeAbout() {
  const [about, setAbout] = useState<AboutData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-about.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load home about");
        return response.json();
      })
      .then((data: AboutData) => {
        if (active) setAbout(data);
      })
      .catch(() => {
        if (active) setAbout(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!about) return null;
  return (
    <section className="home-about" id="about">
      <div className="home-about-inner max-w-screen">
        <div className="home-about-image fade-in-bottom" data-scroll-animate data-scroll-delay="200">
          <Image
            alt={about.imageAlt}
            fill
            sizes="(max-width: 900px) 100vw, 44vw"
            src={about.image}
          />
        </div>

        <div className="home-about-copy fade-in-bottom" data-scroll-animate data-scroll-delay="200">
          <p className="home-about-eyebrow">{about.eyebrow}</p>
          <h2>{about.title}</h2>
          <p className="home-about-description">{about.description}</p>

          <div className="home-about-facts">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>

          <Link className="home-about-link" href={about.href}>
            {about.button}
            <Image
              alt=""
              aria-hidden="true"
              height={14}
              src={about.arrowIcon}
              width={14}
              
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
