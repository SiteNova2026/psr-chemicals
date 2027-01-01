import Image from "next/image";
import Link from "next/link";
import "../../styles/industries-we-serve/ProcessStages.scss";

type ProcessGuidance = {
  subtitle: string;
  stages: { title: string; description: string }[];
  assurance: {
    eyebrow: string;
    title: string;
    points: string[];
    actionLabel: string;
  };
};

type ProcessStagesProps = {
  guidance: ProcessGuidance;
};

export default function ProcessStages({ guidance }: ProcessStagesProps) {
  return (
    <section className="industry-process" aria-labelledby="industry-process-title">
      <div className="industry-process-inner max-w-screen">
        <div className="industry-process-notes">
          <header>
            <h2 id="industry-process-title">Process Stages &amp; Application Notes</h2>
            <p>{guidance.subtitle}</p>
          </header>
          <div className="industry-process-grid">
            {guidance.stages.map((stage) => (
              <article className="industry-process-card" key={stage.title}>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="industry-supply-assurance" aria-labelledby="supply-assurance-title">
          <p className="industry-supply-eyebrow">{guidance.assurance.eyebrow}</p>
          <h2 id="supply-assurance-title">{guidance.assurance.title}</h2>
          <ul>
            {guidance.assurance.points.map((point) => (
              <li key={point}>
                <span aria-hidden="true">&#10003;</span>
                {point}
              </li>
            ))}
          </ul>
          <Link href="/get-quotes">
            {guidance.assurance.actionLabel}
            <Image alt="" aria-hidden="true" height={14} src="/svg/right-arrow.svg" width={14} />
          </Link>
        </aside>
      </div>
    </section>
  );
}