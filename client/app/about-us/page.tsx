import Hero from "../layout/Hero";
import AboutOverview from "../components/about-us/AboutOverview";
import AboutBusinessFocus from "../components/about-us/AboutBusinessFocus";
import AboutOperations from "../components/about-us/AboutOperations";
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import FooterCta from "../layout/FooterCta";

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
      <FooterCta/>
      <Footer />
    </>
  );
}
