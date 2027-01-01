"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import commonProcess from "../../../public/data/industries/details/common-process.json";
import "../../styles/industries-we-serve/IndustryDetail.scss";
import ProcessStages from "./ProcessStages";
import RecommendedChemicals from "./RecommendedChemicals";

export type IndustryDetailData = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  products: string[];
  recommendedSpecifications?: Record<string, { grade: string; packaging: string; application: string }>;
  processGuidance?: {
    subtitle: string;
    stages: { title: string; description: string }[];
    assurance: {
      eyebrow: string;
      title: string;
      points: string[];
      actionLabel: string;
    };
  };
};

type IndustryDetailProps = {
  industry: IndustryDetailData;
  industries: { id: string; name: string }[];
};

export default function IndustryDetail({ industry, industries }: IndustryDetailProps) {
  const [selectedIndustry, setSelectedIndustry] = useState(industry);
  const catalogueHref = `/products`;
  const recommendedSpecifications =
    selectedIndustry.recommendedSpecifications ?? commonProcess.recommendedSpecifications;
  const processGuidance = selectedIndustry.processGuidance ?? commonProcess.processGuidance;

  async function handleIndustryChange(industryId: string) {
    const response = await fetch(`/data/industries/details/${industryId}.json`);
    if (response.ok) setSelectedIndustry((await response.json()) as IndustryDetailData);
  }

  return (
    <main className="industry-detail-page">
      <div className="industry-detail">
        <div className="industry-detail-toolbar max-w-screen">
          <nav aria-label="Breadcrumb" className="industry-detail-breadcrumb">
            <Link href="/industries-we-serve">
              All Industries
            </Link>
            <span aria-hidden="true">/</span>
            <span>{selectedIndustry.name}</span>
          </nav>
          <label className="industry-detail-switch">
            <span>Switch Industry:</span>
            <select
              aria-label="Switch industry"
              onChange={(event) => void handleIndustryChange(event.target.value)}
              value={selectedIndustry.id}
            >
              {industries.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </label>
        </div>

        <section className="industry-detail-main max-w-screen" aria-labelledby="industry-detail-title">
          <div className="industry-detail-copy">
            <div className="industry-detail-meta">
              <span>{selectedIndustry.category}</span>
              <span>{selectedIndustry.products.length} Core Chemicals · Chennai Dispatch</span>
            </div>
            <h1 id="industry-detail-title">{selectedIndustry.name}</h1>
            <p>{selectedIndustry.description}</p>
            <div className="industry-detail-actions">
              <Link className="industry-detail-quote" href="/get-quotes">
                Request Quote for {selectedIndustry.name}
                <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
              </Link>
              <Link className="industry-detail-catalogue" href={catalogueHref}>
                View Full Catalogue
              </Link>
            </div>
          </div>

          <div className="industry-detail-image">
            <Image alt={selectedIndustry.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 40vw" src={selectedIndustry.image} />
          </div>
        </section>
      </div>
      <RecommendedChemicals
        industryName={selectedIndustry.name}
        products={selectedIndustry.products}
        specifications={recommendedSpecifications}
      />
      {processGuidance && <ProcessStages guidance={processGuidance} />}
    </main>
  );
}