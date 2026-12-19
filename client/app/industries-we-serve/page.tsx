import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import Hero from "../../app/layouts/Hero";
import IndustriesContent, { type IndustriesPageData } from "../components/industries-we-serve/IndustriesContent";
import industriesData from "../../public/data/industries/industries-we-serve.json";

type PageData = IndustriesPageData & { title: string };

export default function IndustriesWeServe() {
  const page: PageData = industriesData;

  return (
    <>
      <Header />
      <main>
        <Hero dataUrl="/data/industries/industries-we-serve.json" />
        <IndustriesContent data={page} />
      </main>
      <Footer />
    </>
  );
}
