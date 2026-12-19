"use client";

import { useEffect, useState } from "react";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import Hero from "../layouts/Hero";

type PageData = { title: string };

export default function Products() {
  const [page, setPage] = useState<PageData | null>(null);

  useEffect(() => {
    fetch("/data/products/products.json")
      .then((response) => response.json())
      .then((data: PageData) => setPage(data));
  }, []);

  if (!page) return null;

  return (
    <>
      <Header />
      <main><Hero dataUrl="/data/products/products.json" /></main>
      <Footer />
    </>
  );
}
