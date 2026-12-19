import { Suspense } from "react";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import Hero from "../layouts/Hero";
import ProductsCatalogue from "../components/products/ProductsCatalogue";

export default function Products() {
  return (
    <>
      <Header />
      <main>
        <Hero dataUrl="/data/products/products.json" />
        <Suspense fallback={null}>
          <ProductsCatalogue />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
