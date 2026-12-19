"use client";

import { useEffect, useState } from "react";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import Hero from "../../app/layouts/Hero";
import ContactContent, { type ContactContentData } from "../components/contact-us/ContactContent";

type PageData = ContactContentData & { title: string };

export default function ContactUs() {
  const [page, setPage] = useState<PageData | null>(null);

  useEffect(() => {
    fetch("/data/contact/contact-us.json")
      .then((response) => response.json())
      .then((data: PageData) => setPage(data));
  }, []);

  if (!page) return null;

  return (
    <>
      <Header />
      <Hero dataUrl="/data/contact/contact-us.json" />
      <ContactContent data={page} />

      <Footer />
    </>
  );
}
