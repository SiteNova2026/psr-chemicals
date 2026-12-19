import Footer from "../layouts/Footer";
import Header from "../layouts/Header";
import WaterTreatmentFlow from "../components/water-treatment/WaterTreatmentFlow";
import WaterTreatmentChemicals from "../components/water-treatment/WaterTreatmentChemicals";
import SupportingChemicals from "../components/water-treatment/SupportingChemicals";

export default function WaterTreatment() {
  return (
    <>
      <Header />
      <main>
        <WaterTreatmentFlow />
        <WaterTreatmentChemicals />
        <SupportingChemicals />
      </main>
      <Footer />
    </>
  );
}
