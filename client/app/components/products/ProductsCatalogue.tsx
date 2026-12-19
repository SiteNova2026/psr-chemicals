"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import FeaturedCard, { FeaturedCardData } from "../../layouts/FeaturedCard";
import "../../styles/products/Products-catalogue.scss";

type Product = {
  name: string;
  category: string;
  formula: string;
  form: string;
  description: string;
  image: string;
};

type CatalogueData = {
  categories: string[];
  products: Product[];
};

export default function ProductsCatalogue() {
  const searchParams = useSearchParams();
  const [catalogue, setCatalogue] = useState<CatalogueData | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Products");
  const [sort, setSort] = useState("catalogue");

  useEffect(() => {
    fetch("/data/products/products-catalogue.json")
      .then((response) => response.json())
      .then((data: CatalogueData) => setCatalogue(data));
  }, []);

  useEffect(() => {
    if (!catalogue) return;

    const requestedCategory = searchParams.get("category");
    setCategory(
      requestedCategory && catalogue.categories.includes(requestedCategory)
        ? requestedCategory
        : "All Products",
    );
  }, [catalogue, searchParams]);

  useEffect(() => {
    setQuery(searchParams.get("search") ?? "");
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    if (!catalogue) return [];

    const normalizedQuery = query.trim().toLowerCase();
    const requestedProducts = searchParams.get("products")?.split("|").filter(Boolean) ?? [];
    const filtered = catalogue.products.filter((product) => {
      const matchesCategory = category === "All Products" || product.category === category;
      const matchesIndustry = requestedProducts.length === 0 || requestedProducts.includes(product.name);
      const matchesQuery =
        !normalizedQuery ||
        [product.name, product.category, product.formula, product.form, product.description]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesIndustry && matchesQuery;
    });

    if (sort === "name") return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "category") return [...filtered].sort((a, b) => a.category.localeCompare(b.category));
    return filtered;
  }, [catalogue, query, category, sort, searchParams]);

  if (!catalogue) return null;

  return (
    <section className="products-catalogue" aria-label="Product catalogue">
      <div className="products-catalogue-inner max-w-screen">
        <div className="products-tools">
          <label className="products-search">
            <span className="search-icon" aria-hidden="true" />
            <input
              aria-label="Search products"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by chemical name, formula, or application (e.g. HCl, RO, coagulant)..."
              type="search"
              value={query}
            />
          </label>

          <div className="products-categories" aria-label="Product categories">
            {catalogue.categories.map((item) => (
              <button
                className={category === item ? "is-active" : ""}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="products-toolbar">
            <span className="products-filter">
              {searchParams.get("industry") ?? (category === "All Products" ? "All Industrial Applications" : category)}
            </span>
            <select
              aria-label="Sort products"
              className="products-sort"
              onChange={(event) => setSort(event.target.value)}
              value={sort}
            >
              <option value="catalogue">Sort: Catalogue Order</option>
              <option value="name">Sort: Name</option>
              <option value="category">Sort: Category</option>
            </select>
            <p>
              Showing <strong>{filteredProducts.length}</strong> of <strong>{catalogue.products.length}</strong> products
            </p>
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => {
            const productId = product.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            const card: FeaturedCardData = {
              category: product.category,
              formula: product.formula,
              name: product.name,
              type: product.form,
              description: product.description,
              image: product.image,
              imageAlt: product.name,
              href: `/products/${productId}`,
            };

            return (
              <FeaturedCard
                arrowIcon="/svg/right-arrow.svg"
                card={card}
                detailsLabel="View Details"
                key={product.name}
                quoteHref={`/get-quotes?product=${encodeURIComponent(product.name)}`}
                quoteLabel="Get Quote"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
