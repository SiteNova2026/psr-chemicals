import { Suspense } from "react";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import Hero from "../layouts/Hero";
import QuoteRequestForm, { type QuoteCopy } from "../components/get-quotes/QuoteRequestForm";
import quoteData from "../../public/data/get-quotes/get-quotes.json";

export default function GetQuotes() {
  return (
    <>
      <Header />
      <main>
        <Hero dataUrl="/data/get-quotes/get-quotes.json" />
        <Suspense fallback={null}>
          <QuoteRequestForm copy={quoteData.quotation as QuoteCopy} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
