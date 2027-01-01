import Image from "next/image";
import Link from "next/link";
import productCatalogue from "../../../public/data/products/products-catalogue.json";
import "../../styles/industries-we-serve/RecommendedChemicals.scss";

type CatalogueProduct = (typeof productCatalogue.products)[number];

type ProductSpecification = {
  grade: string;
  packaging: string;
  application: string;
};

type RecommendedChemicalsProps = {
  industryName: string;
  products: string[];
  specifications: Record<string, ProductSpecification>;
};

const productsByName = Object.fromEntries(
  productCatalogue.products.map((product) => [product.name, product]),
) as Record<string, CatalogueProduct>;

export default function RecommendedChemicals({ industryName, products, specifications }: RecommendedChemicalsProps) {
  return (
    <section className="recommended-chemicals" aria-labelledby="recommended-chemicals-title">
      <div className="recommended-chemicals-inner max-w-screen">
        <header className="recommended-chemicals-header">
          <div>
            <h2 id="recommended-chemicals-title">Recommended Chemicals</h2>
            <p>Grades, packaging formats, and process roles supplied for {industryName}</p>
          </div>
          <span>COA &amp; MSDS Available on Dispatch</span>
        </header>

        <div className="recommended-chemicals-grid">
          {products.map((productName) => {
            const product = productsByName[productName];
            if (!product) return null;

            const specification = specifications[productName];

            return (
              <article className="recommended-chemical-card" key={productName}>
                <div className="recommended-chemical-image">
                  <Image alt={productName} fill sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw" src={product.image} />
                </div>
                <div className="recommended-chemical-content">
                  <h3>{productName}</h3>
                  <p><strong>{specification ? "Grade:" : "Form:"}</strong> {specification?.grade ?? product.form}</p>
                  {specification && <p><strong>Pack:</strong> {specification.packaging}</p>}
                  <p className="recommended-chemical-application">{specification?.application ?? product.description}</p>
                  <Link className="recommended-chemical-quote" href="/get-quotes">
                    Request Quote
                    <Image alt="" aria-hidden="true" height={14} src="/svg/right-arrow.svg" width={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}