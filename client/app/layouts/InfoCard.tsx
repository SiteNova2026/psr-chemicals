import Link from "next/link";
import "../styles/layout/InfoCard.scss";

export type InfoCardData = {
  number: string;
  title: string;
  description: string;
  formula?: string;
  actionLabel?: string;
  actionHref?: string;
};

export default function InfoCard({ item }: { item: InfoCardData }) {
  return (
    <article className="home-why-us-card fade-in-bottom" data-scroll-animate data-scroll-delay="200">
      <span className="home-why-us-number">{item.number}</span>
      <h3>{item.title}</h3>
      {item.formula && <p className="home-why-us-formula">{item.formula}</p>}
      <p>{item.description}</p>
      {item.actionLabel && item.actionHref && (
        <Link className="home-why-us-action" href={item.actionHref}>
          {item.actionLabel}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </article>
  );
}
