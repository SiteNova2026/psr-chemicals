import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import Hero from "../../app/layouts/Hero";
import industriesData from "../../public/data/industries/industries-we-serve.json";

type PageData = typeof industriesData & { title: string };

export default function IndustriesWeServe() {
  const page: PageData = industriesData;

  return (
    <>
      <Header />
      <main>
        <Hero dataUrl="/data/industries/industries-we-serve.json" />
      </main>
      <Footer />
    </>
  );
}
