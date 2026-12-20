import Image from "next/image";
import Link from "next/link";
import AtomPattern, { softOnLight } from "../components/common/AtomPattern";
import "../styles/layout/FeaturedCard.scss";

export type FeaturedCardData = {
  category: string;
  formula: string;
  name: string;
  type: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

type FeaturedCardProps = {
  card: FeaturedCardData;
  arrowIcon: string;
  detailsLabel: string;
  quoteLabel: string;
  quoteHref: string;
};

export default function FeaturedCard({
  card,
  arrowIcon,
  detailsLabel,
  quoteLabel,
  quoteHref,
}: FeaturedCardProps) {
  return (
    <article className="featured-card fade-in-bottom" data-scroll-animate data-scroll-delay="200">
      <div className="featured-card-image">
        <img
          alt={card.imageAlt}
          src={card.image}
        />
      </div>
      <div className="featured-card-content">
        <p className="featured-card-meta">
          <span>{card.category}</span>
          {card.formula && <b>{card.formula}</b>}
          {card.type && <span>{card.type}</span>}
        </p>
        <h3>{card.name}</h3>
        <p className="featured-card-description">{card.description}</p>
        <div className="featured-card-pattern" aria-hidden="true">
          <AtomPattern name="diagonal" colors={softOnLight} animate={false} />
        </div>
        <div className="featured-card-actions">
          <Link href={card.href}>
            {detailsLabel}
            <Image
              alt=""
              aria-hidden="true"
              height={14}
              src={arrowIcon}
              width={14}
            />
          </Link>
          <Link
            className="button button-primary featured-card-quote"
            href={quoteHref}
          >
            {quoteLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
