"use client";

import Image from "next/image";
import Link from "next/link";
import "../../styles/industries-we-serve/IndustriesContent.scss";

type IndustryProduct = {
    name: string;
    catalogueName?: string;
};

type IndustryApplication = {
    number: string;
    name: string;
    description: string;
    image: string;
    imageAlt: string;
    products: IndustryProduct[];
};

export type IndustriesPageData = {
    applications: IndustryApplication[];
};

type IndustriesContentProps = {
    data: IndustriesPageData;
};

export default function IndustriesContent({ data }: IndustriesContentProps) {
    return (
        <section className="industry-applications" aria-label="Industrial application areas">
            <div className="industry-applications-inner max-w-screen">
                {data.applications.map((application, index) => {
                    const catalogueProducts = application.products
                        .flatMap((product) => product.catalogueName ? [product.catalogueName] : []);
                    const catalogueParams = new URLSearchParams({
                        industry: application.name,
                        products: catalogueProducts.join("|"),
                    });
                    const catalogueHref = `/products?${catalogueParams.toString()}`;

                    return (
                        <article
                            className={`industry-card${index % 2 === 1 ? " is-reversed" : ""}`}
                            id={`industry-${application.number}`}
                            key={application.number}
                        >
                            <div className="industry-card-image">
                                <Image
                                    alt={application.imageAlt}
                                    fill
                                    priority={index < 2}
                                    sizes="(max-width: 760px) 100vw, 40vw"
                                    src={application.image}
                                />
                            </div>

                            <div className="industry-card-content">
                                <p className="industry-card-kicker">
                                    <span>{application.number}.</span> Application Area
                                </p>
                                <h2>{application.name}</h2>
                                <p className="industry-card-description">{application.description}</p>

                                <div className="industry-card-products">
                                    <h3>Relevant Products in Our Catalogue</h3>
                                    <ul>
                                        {application.products.map((product) => (
                                            <li key={product.name}>
                                                <Link
                                                    aria-label={`Browse ${product.name} in the product catalogue`}
                                                    href={product.catalogueName
                                                        ? `/products?search=${encodeURIComponent(product.catalogueName)}`
                                                        : "/products"}
                                                >
                                                    <span>{product.name}</span>
                                                    <span aria-hidden="true">→</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="industry-card-actions">
                                    <Link className="industry-enquiry-link" href={`/get-quotes?industry=${encodeURIComponent(application.name)}`}>
                                        Enquire for {application.name}
                                        <span aria-hidden="true">→</span>
                                    </Link>
                                    <Link className="industry-catalogue-link" href={catalogueHref}>
                                        Filter Catalogue by {application.name}
                                    </Link>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}