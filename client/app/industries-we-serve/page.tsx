"use client";

import { useEffect, useState } from "react";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";

type PageData = { title: string };

export default function IndustriesWeServe() {
  const [page, setPage] = useState<PageData | null>(null);

  useEffect(() => {
    fetch("/data/industries-we-serve.json")
      .then((response) => response.json())
      .then((data: PageData) => setPage(data));
  }, []);

  if (!page) return null;

  return (
    <>
      <Header />
      <main>{page.title}</main>
      <Footer />
    </>
  );
}
