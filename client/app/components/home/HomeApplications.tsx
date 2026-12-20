"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/home/HomeApplications.scss";

type Application = {
  number: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  products: {
    name: string;
    formula: string;
  }[];
};

type ApplicationsData = {
  eyebrow: string;
  title: string;
  description: string;
  browseLabel: string;
  browseHref: string;
  arrowIcon: string;
  items: Application[];
};

export default function HomeApplications() {
  const [applications, setApplications] = useState<ApplicationsData | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-applications.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load industrial applications");
        return response.json();
      })
      .then((data: ApplicationsData) => {
        if (active) setApplications(data);
      })
      .catch(() => {
        if (active) setApplications(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!applications) return null;

  const activeApplication = applications.items[activeIndex] ?? applications.items[0];

  return (
    <section className="home-applications" id="industrial-applications">
      <div className="home-applications-inner max-w-screen">
        <header className="home-applications-header fade-in-bottom" data-scroll-animate data-scroll-delay="200">
          <div>
            <p>{applications.eyebrow}</p>
            <h2>{applications.title}</h2>
            <span>{applications.description}</span>
          </div>
          <Link className="home-applications-browse" href={applications.browseHref}>
            {applications.browseLabel}
            <Image alt="" aria-hidden="true" height={16} src={applications.arrowIcon} width={16} />
          </Link>
        </header>

        <div className="home-applications-layout">
          <div className="home-applications-tabs" role="tablist" aria-label={applications.title}>
            {applications.items.map((application, index) => (
              <button
                aria-selected={activeIndex === index}
                className={`home-applications-tab${activeIndex === index ? " is-active" : ""}`}
                key={application.number}
                onClick={() => setActiveIndex(index)}
                role="tab"
                type="button"
              >
                <span>{application.number}</span>
                <strong>{application.name}</strong>
                <Image alt="" aria-hidden="true" height={14} src={applications.arrowIcon} width={14} />
              </button>
            ))}
          </div>

          <div className="home-applications-feature">
            <div className="home-applications-image">
              <Image
                alt={activeApplication.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 44vw"
                src={activeApplication.image}
              />
            </div>

            <div className="home-applications-content">
              <h3>{activeApplication.name}</h3>
              <p>{activeApplication.description}</p>

              <div className="home-applications-products">
                <h4>Relevant Products</h4>
                {activeApplication.products.map((product) => (
                  <Link href={activeApplication.href} key={product.name}>
                    <strong>{product.name}</strong>
                    <b>{product.formula}</b>
                  </Link>
                ))}
              </div>

              <Link className="button button-primary home-applications-link" href={activeApplication.href}>
                View {activeApplication.name} Chemicals
                <Image alt="" aria-hidden="true" height={16} src={applications.arrowIcon} width={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
