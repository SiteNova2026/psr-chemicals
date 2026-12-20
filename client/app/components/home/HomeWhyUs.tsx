"use client";

import { useEffect, useRef, useState } from "react";
import InfoCard from "../../layouts/InfoCard";
import "../../styles/home/HomeWhyUs.scss";
import AtomPattern from "../../components/common/AtomPattern";

type WhyUsItem = {
  number: string;
  title: string;
  description: string;
};

type WhyUsData = {
  eyebrow: string;
  title: string;
  moleculeIcon: string;
  items: WhyUsItem[];
};

export default function HomeWhyUs() {
  const [whyUs, setWhyUs] = useState<WhyUsData | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [whyUs]);

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-why-us.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load why PSR chemicals");
        return response.json();
      })
      .then((data: WhyUsData) => {
        if (active) setWhyUs(data);
      })
      .catch(() => {
        if (active) setWhyUs(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!whyUs) return null;

  return (
    <section
      className={`home-why-us${isVisible ? " is-visible" : ""}`}
      id="why-psr-chemicals"
      ref={sectionRef}
    >
      <div className="home-why-us-inner max-w-screen">
        <header className="home-why-us-header fade-in-bottom" data-scroll-animate data-scroll-delay="200">
          <div>
            <p>{whyUs.eyebrow}</p>
            <h2>{whyUs.title}</h2>
          </div>
          <div className="home-why-us-atoms hidden lg:block" aria-hidden="true">
            <AtomPattern name="naphthalene" />
          </div>

        </header>

        <div className="home-why-us-grid">
          
          {whyUs.items.map((item, index) => (
            <div className="home-why-us-stage" key={item.number}>
              <InfoCard item={item} />
              {index < whyUs.items.length - 1 && (
                <span className="stage-connector" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
