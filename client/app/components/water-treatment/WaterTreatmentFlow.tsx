"use client";

import { useEffect, useRef, useState } from "react";
import InfoCard from "../../layouts/InfoCard";
import "../../styles/water-treatment/WaterTreatmentFlow.scss";

type FlowStage = {
  stage: string;
  title: string;
  formula: string;
  description: string;
  href: string;
};

type FlowData = {
  eyebrow: string;
  title: string;
  stages: FlowStage[];
};

export default function WaterTreatmentFlow() {
  const [flow, setFlow] = useState<FlowData | null>(null);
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
  }, [flow]);

  useEffect(() => {
    let active = true;

    fetch("/data/water-treatment/water-treatment-flow.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load treatment flow");
        return response.json();
      })
      .then((data: FlowData) => {
        if (active) setFlow(data);
      })
      .catch(() => {
        if (active) setFlow(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!flow) return null;

  return (
    <section
      className={`water-treatment-flow${isVisible ? " is-visible" : ""}`}
      aria-labelledby="water-treatment-flow-title"
      ref={sectionRef}
    >
      <div className="water-treatment-flow-inner max-w-screen">
        <p className="water-treatment-flow-eyebrow">{flow.eyebrow}</p>
        <h2 id="water-treatment-flow-title">{flow.title}</h2>

        <div className="water-treatment-flow-grid">
          {flow.stages.map((stage, index) => (
            <div className="water-treatment-stage-wrap" key={stage.title}>
              {index < flow.stages.length - 1 && (
                <span className="stage-connector" aria-hidden="true" />
              )}
              <InfoCard
                item={{
                  number: stage.stage,
                  title: stage.title,
                  description: stage.description,
                  formula: stage.formula,
                  actionLabel: "Inspect Chemical",
                  actionHref: stage.href,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
