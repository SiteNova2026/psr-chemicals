import AboutHero from "../components/about-us/AboutHero";
import AboutOverview from "../components/about-us/AboutOverview";
import AboutBusinessFocus from "../components/about-us/AboutBusinessFocus";
import AboutOperations from "../components/about-us/AboutOperations";
import Footer from "../layout/Footer";
import Header from "../layout/Header";

export default function AboutUs() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutOverview />
        <AboutBusinessFocus />
        <AboutOperations />
      </main>
      <Footer />
    </>
  );
}
