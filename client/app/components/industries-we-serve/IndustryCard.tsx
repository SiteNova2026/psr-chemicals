import Image from "next/image";
import Link from "next/link";
import "../../styles/industries-we-serve/IndustryCard.scss";

type IndustryCardData = {
  category: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  products: string[];
};

type IndustryCardProps = {
  industry: IndustryCardData;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function IndustryCard({ industry }: IndustryCardProps) {
  const catalogueHref = `/products?${new URLSearchParams({
    industry: industry.name,
    products: industry.products.join("|"),
  }).toString()}`;

  return (
    <article className="industry-card">
      <div className="industry-card-image">
        <Image alt={industry.imageAlt} fill sizes="(max-width: 760px) 100vw, 40vw" src={industry.image} />
      </div>

      <div className="industry-card-content">
        <div className="industry-card-meta">
          <span>{industry.category}</span>
          <span>{industry.products.length} Relevant Chemicals</span>
        </div>

        <h2>{industry.name}</h2>
        <p className="industry-card-description">{industry.description}</p>

        <div className="industry-card-products">
          <h3>Relevant Products in Our Catalogue</h3>
          <div className="industry-card-product-list">
            {industry.products.map((productName) => (
              <Link href={`/products/${slugify(productName)}`} key={productName}>
                <span>{productName}</span>
                <Image alt="" aria-hidden="true" height={14} src="/svg/right-arrow.svg" width={14} />
              </Link>
            ))}
          </div>
        </div>

        <div className="industry-card-actions">
          <Link className="industry-card-enquire" href="/get-quotes">
            Enquire for {industry.name}
            <Image alt="" aria-hidden="true" height={16} src="/svg/right-arrow.svg" width={16} />
          </Link>
          <Link className="industry-card-filter" href={catalogueHref}>
            Filter Catalogue by {industry.name}
          </Link>
        </div>
      </div>
    </article>
  );
}