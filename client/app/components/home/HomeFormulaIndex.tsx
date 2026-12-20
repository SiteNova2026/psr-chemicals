"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/home/HomeFormulaIndex.scss";

type FormulaItem = {
  formula: string;
  name: string;
  href: string;
};

type FormulaIndexData = {
  eyebrow: string;
  items: FormulaItem[];
};

export default function HomeFormulaIndex() {
  const [index, setIndex] = useState<FormulaIndexData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/data/home/home-formula-index.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load formula index");
        return response.json();
      })
      .then((data: FormulaIndexData) => {
        if (active) setIndex(data);
      })
      .catch(() => {
        if (active) setIndex(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!index) return null;

  return (
    <section className="home-formula-index fade-in-bottom" data-scroll-animate data-scroll-delay="200" aria-label={index.eyebrow}>
      <div className="home-formula-index-inner max-w-screen">
        <p className="home-formula-index-eyebrow">{index.eyebrow}</p>
        <div className="home-formula-index-list">
          {index.items.map((item) => (
            <Link className="home-formula-index-item" href={item.href} key={`${item.formula}-${item.name}`}>
              <span className="home-formula-index-formula">{item.formula}</span>
              <strong>{item.name}</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
