"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../../styles/about-us/AboutOperations.scss";

type OperationItem = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  linkLabel: string;
  linkHref: string;
  layout: "image-left" | "content-left";
};

type OperationsData = {
  items: OperationItem[];
};

export default function AboutOperations() {
  const [operations, setOperations] = useState<OperationsData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/data/about-us/about-operations.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load about operations");
        return response.json();
      })
      .then((data: OperationsData) => {
        if (active) setOperations(data);
      })
      .catch(() => {
        if (active) setOperations(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!operations) return null;

  return (
    <section className="about-operations" aria-label="Business operations">
      <div className="about-operations-inner max-w-screen">
        {operations.items.map((item) => (
          <article
            className={`about-operation about-operation-${item.layout}`}
            key={item.number}
          >
            <div className="about-operation-image">
              <Image
                alt={item.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                src={item.image}
              />
            </div>

            <div className="about-operation-copy">
              <p>{item.number}</p>
              <h2>{item.title}</h2>
              <span>{item.description}</span>
              <Link href={item.linkHref}>
                {item.linkLabel}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
