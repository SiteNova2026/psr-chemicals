import HomeAbout from "./components/home/HomeAbout";
import HomeDivisions from "./components/home/HomeDivisions";
import HomeApplications from "./components/home/HomeApplications";
import HomeCatalogue from "./components/home/HomeCatalogue";
import HomeFormulaIndex from "./components/home/HomeFormulaIndex";
import HomeFeatured from "./components/home/HomeFeatured";
import HomeWhyUs from "./components/home/HomeWhyUs";
import HomeHero from "./components/home/HomeHero";
import Footer from "./layouts/Footer";
import Header from "./layouts/Header";
import FooterCta from "./layouts/FooterCta";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeHero />
        <HomeAbout />
        <HomeDivisions />
        <HomeCatalogue />
        <HomeFeatured />
        <HomeFormulaIndex />
        <HomeApplications />
        <HomeWhyUs />
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
