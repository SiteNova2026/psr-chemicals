import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import FeaturedCard, { FeaturedCardData } from "../../layouts/FeaturedCard";
import Footer from "../../layouts/Footer";
import Header from "../../layouts/Header";
import "../../styles/products/Product-detail.scss";

type ProductDetail = {
  name: string;
  category: string;
  formula: string;
  form: string;
  description: string;
  image: string;
  casRegistry: string;
  packaging: string;
  applications: string[];
  productApplications: string;
  notice: string;
  quoteLabel: string;
};

type CatalogueProduct = {
  name: string;
  category: string;
  formula: string;
  form: string;
  description: string;
  image: string;
};

async function getData(): Promise<{
  details: Record<string, ProductDetail>;
  products: CatalogueProduct[];
}> {
  const publicDirectory = path.join(
    process.cwd(),
    "public",
    "data",
    "products",
  );
  const [detailsJson, catalogueJson] = await Promise.all([
    readFile(path.join(publicDirectory, "product-details.json"), "utf8"),
    readFile(path.join(publicDirectory, "products-catalogue.json"), "utf8"),
  ]);

  const details = JSON.parse(detailsJson) as Record<string, ProductDetail>;
  const catalogue = JSON.parse(catalogueJson) as {
    products: CatalogueProduct[];
  };
  return { details, products: catalogue.products };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function generateStaticParams() {
  const catalogueJson = await readFile(
    path.join(
      process.cwd(),
      "public",
      "data",
      "products",
      "products-catalogue.json",
    ),
    "utf8",
  );
  const catalogue = JSON.parse(catalogueJson) as {
    products: CatalogueProduct[];
  };
  return catalogue.products.map((product) => ({ slug: slugify(product.name) }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { details, products } = await getData();
  const catalogueProduct = products.find(
    (product) => slugify(product.name) === slug,
  );
  const detail = details[slug];

  if (!catalogueProduct) notFound();

  const product: ProductDetail = detail ?? {
    name: catalogueProduct.name,
    category: catalogueProduct.category,
    formula: catalogueProduct.formula,
    form: catalogueProduct.form,
    description: catalogueProduct.description,
    image: catalogueProduct.image,
    casRegistry: "Contact for details",
    packaging: "Contact us for product specifications and availability",
    applications: [
      "Industrial Processing",
      "Water Treatment",
      "Effluent Treatment",
    ],
    productApplications:
      "Contact us for product specifications and availability",
    notice:
      "Contact us for product specifications and availability. Bulk supply quantities and packaging options can be requested via the quotation form.",
    quoteLabel: `Get a Quote for ${catalogueProduct.name}`,
  };

  const sameCategory = products.filter(
    (item) => item.category === product.category && slugify(item.name) !== slug,
  );
  const fallback = products.filter((item) => slugify(item.name) !== slug);
  const relevantProducts = [...sameCategory, ...fallback]
    .filter(
      (item, index, items) =>
        items.findIndex((candidate) => candidate.name === item.name) === index,
    )
    .slice(0, 3);

  return (
    <>
      <Header />
      <main>
        <section className="product-detail">
          <div className="product-detail-inner max-w-screen">
            <nav className="product-detail-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/products">Products</Link>
              <span>/</span>
              <Link
                href={`/products?category=${encodeURIComponent(product.category)}`}
              >
                {product.category}
              </Link>
              <span>/</span>
              <span>{product.name}</span>
            </nav>

            <div className="product-detail-layout">
              <div className="product-detail-image">
                <img alt={product.name} src={product.image} />
              </div>

              <div className="product-detail-copy">
                <p className="product-detail-meta">
                  <span>{product.category}</span>
                  <i />
                  <b>{product.formula}</b>
                  <i />
                  <span>{product.form}</span>
                </p>
                <h1>{product.name}</h1>
                <p className="product-detail-description">
                  {product.description}
                </p>

                <div className="product-detail-actions">
                  <Link className="primary" href="/get-quotes">
                    {product.quoteLabel}
                  </Link>
                  <Link className="secondary" href="/contact-us">
                    Enquire About Supply
                  </Link>
                </div>

                <dl className="product-detail-facts">
                  <div>
                    <dt>Chemical Formula</dt>
                    <dd>{product.formula}</dd>
                  </div>
                  <div>
                    <dt>CAS Registry No.</dt>
                    <dd>{product.casRegistry}</dd>
                  </div>
                  <div>
                    <dt>Product Specifications</dt>
                    <dd>{product.productApplications}</dd>
                  </div>
                  <div>
                    <dt>Packaging Details</dt>
                    <dd>{product.packaging}</dd>
                  </div>
                </dl>

                <div className="product-detail-applications">
                  <h2>Relevant Industrial Applications</h2>
                  <div>
                    {product.applications.map((application) => (
                      <span key={application}>{application}</span>
                    ))}
                  </div>
                </div>

                <p className="product-detail-notice">
                  <span aria-hidden="true">i</span>
                  {product.notice}
                </p>
              </div>
            </div>
          </div>
          {relevantProducts.length > 0 && (
            <section
              className="relevant-products"
              aria-labelledby="relevant-products-title"
            >
              <div className="max-w-screen">
                <header>
                  <p>RELATED PRODUCTS</p>
                  <h2 id="relevant-products-title">Explore Similar Products</h2>
                </header>
                <div className="relevant-products-grid">
                  {relevantProducts.map((item) => {
                    const itemSlug = slugify(item.name);
                    const card: FeaturedCardData = {
                      category: item.category,
                      formula: item.formula,
                      name: item.name,
                      type: item.form,
                      description: item.description,
                      image: item.image,
                      imageAlt: item.name,
                      href: `/products/${itemSlug}`,
                    };

                    return (
                      <FeaturedCard
                        arrowIcon="/svg/right-arrow.svg"
                        card={card}
                        detailsLabel="View Details"
                        key={item.name}
                        quoteHref="/get-quotes"
                        quoteLabel="Get Quote"
                      />
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
