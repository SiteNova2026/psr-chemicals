import Hero from "../layouts/Hero";
import AboutOverview from "../components/about-us/AboutOverview";
import AboutBusinessFocus from "../components/about-us/AboutBusinessFocus";
import AboutOperations from "../components/about-us/AboutOperations";
import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import FooterCta from "../layouts/FooterCta";

export default function AboutUs() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutOverview />
        <AboutBusinessFocus />
        <AboutOperations />
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
