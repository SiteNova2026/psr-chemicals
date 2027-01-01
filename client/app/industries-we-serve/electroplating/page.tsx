import Footer from "../../layouts/Footer";
import Header from "../../layouts/Header";
import IndustryDetail from "../../components/industries-we-serve/IndustryDetail";
import industriesData from "../../../public/data/industries/industries-we-serve.json";
import industry from "@/public/data/industries/details/electroplating.json";

const industries = industriesData.industryDirectory.industries.map(({ id, name }) => ({ id, name }));

export default function ElectroplatingPage() {
  return (
    <>
      <Header />
      <IndustryDetail industry={industry} industries={industries} />
      <Footer />
    </>
  );
}