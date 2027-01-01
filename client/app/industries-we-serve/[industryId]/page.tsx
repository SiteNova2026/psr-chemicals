import { notFound } from "next/navigation";
import industriesData from "../../../public/data/industries/industries-we-serve.json";
import industryDetails from "../../data/industries/industryDetails";
import IndustryDetail from "../../components/industries-we-serve/IndustryDetail";
import Footer from "../../layouts/Footer";
import Header from "../../layouts/Header";

const industries = industriesData.industryDirectory.industries;

export function generateStaticParams() {
  return industries.map(({ id }) => ({ industryId: id }));
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ industryId: string }>;
}) {
  const { industryId } = await params;
  const industry = industryDetails[industryId as keyof typeof industryDetails];
  if (!industry || !industries.some(({ id }) => id === industryId)) notFound();

  const industryLinks = industries.map(({ id, name }) => ({ id, name }));

  return (
    <>
      <Header />
      <IndustryDetail industry={industry} industries={industryLinks} />
      <Footer />
    </>
  );
}