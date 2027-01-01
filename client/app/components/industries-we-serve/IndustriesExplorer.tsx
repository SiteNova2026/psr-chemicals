"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import industriesData from "../../../public/data/industries/industries-we-serve.json";
import IndustryCard from "./IndustryCard";
import "../../styles/industries-we-serve/IndustriesExplorer.scss";

export default function IndustriesExplorer() {
  const { categories, industries } = industriesData.industryDirectory;
  const categoriesByName = Object.fromEntries(categories.map((category) => [category.name, category]));
  const [search, setSearch] = useState("");

  const selectedIndustry = industries[0];
  const selectedCategoryData = categoriesByName[selectedIndustry.category] ?? categories[0];
  const filteredIndustries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return industries.filter((industry) => {
      const matchesSearch =
        !normalizedSearch ||
        [industry.name, industry.category, ...industry.products].join(" ").toLowerCase().includes(normalizedSearch);

      return matchesSearch;
    });
  }, [industries, search]);

  const selectedCard = {
    ...selectedIndustry,
    description: selectedIndustry.description ?? selectedCategoryData.description,
    image: selectedIndustry.image ?? selectedCategoryData.image,
    imageAlt: selectedIndustry.imageAlt ?? `${selectedIndustry.category} industrial facility`,
  };

  return (
    <section className="industry max-w-screen" aria-label="Industrial applications">
      <IndustryCard industry={selectedCard} />

      <section className="industry-directory" aria-labelledby="industry-directory-title">
        <div className="industry-directory-header">
          <div>
            <h2 id="industry-directory-title">Industries We Serve</h2>
            <p>Browse 25 supported industries and the chemicals relevant to each.</p>
          </div>
          <label className="industry-directory-search">
            <span aria-hidden="true" className="industry-directory-search-icon" />
            <input
              aria-label="Search industry or chemical"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search industry or chemical..."
              type="search"
              value={search}
            />
          </label>
        </div>

        <div className="industry-directory-grid" aria-live="polite">
          {filteredIndustries.map((industry) => (
            <Link
              className="industry-directory-item"
              href="/industries-we-serve/electroplating"
              key={industry.id}
            >
              <Image
                alt=""
                aria-hidden="true"
                className="industry-directory-thumbnail"
                height={40}
                src={industry.image ?? categoriesByName[industry.category]?.image ?? categories[0].image}
                width={40}
              />
              <span className="industry-directory-item-copy">
                <strong>{industry.name}</strong>
                <span>{industry.category} · {industry.products.length} chemicals</span>
              </span>
              <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
            </Link>
          ))}
          {filteredIndustries.length === 0 && <p className="industry-directory-empty">No matching industries found.</p>}
        </div>
      </section>
    </section>
  );
}