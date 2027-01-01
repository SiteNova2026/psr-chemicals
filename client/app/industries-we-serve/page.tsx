import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import Hero from "../../app/layouts/Hero";
import IndustriesExplorer from "../components/industries-we-serve/IndustriesExplorer";
import pageData from "../../public/data/industries/industries-we-serve.json";

export const metadata = {
  title: pageData.title,
  description: pageData.description,
};

export default function IndustriesWeServe() {
  return (
    <>
      <Header />
      <main>
        <Hero dataUrl="/data/industries/industries-we-serve.json" />
        <IndustriesExplorer />
      </main>
      <Footer />
    </>
  );
}
