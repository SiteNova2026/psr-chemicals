"use client";

import { useEffect, useRef, useState } from "react";
import InfoCard from "../../layouts/InfoCard";
import "../../styles/home/HomeWhyUs.scss";
import "../../styles/about-us/AboutBusinessFocus.scss";

type FocusItem = {
  number: string;
  title: string;
  description: string;
};

type FocusData = {
  eyebrow: string;
  title: string;
  items: FocusItem[];
};

export default function AboutBusinessFocus() {
  const [focus, setFocus] = useState<FocusData | null>(null);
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
  }, [focus]);

  useEffect(() => {
    let active = true;

    fetch("/data/about-us/about-business-focus.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load business focus");
        return response.json();
      })
      .then((data: FocusData) => {
        if (active) setFocus(data);
      })
      .catch(() => {
        if (active) setFocus(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!focus) return null;

  return (
    <section
      className={`home-why-us about-business-focus${isVisible ? " is-visible" : ""}`}
      id="business-focus"
      ref={sectionRef}
    >
      <div className="home-why-us-inner max-w-screen">
        <header className="home-why-us-header">
          <div>
            <p>{focus.eyebrow}</p>
            <h2>{focus.title}</h2>
          </div>
        </header>

        <div className="home-why-us-grid">
          {focus.items.map((item, index) => (
            <div className="home-why-us-stage" key={item.number}>
              <InfoCard item={item} />
              {index < focus.items.length - 1 && (
                <span className="stage-connector" aria-hidden="true" />
              )}
            </div >
          ))}
        </div>
      </div>
    </section>
  );
}
