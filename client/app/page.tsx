import HomeAbout from "./components/home/HomeAbout";
import HomeHero from "./components/home/HomeHero";
import Footer from "./layout/Footer";
import Header from "./layout/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeHero />
        <HomeAbout />
      </main>
      <Footer />
    </>
  );
}
