import { notFound } from "next/navigation";
import { Suspense } from "react";
import industriesData from "../../../public/data/industries/industries-we-serve.json";
import industryDetails from "../../data/industries/industryDetails";
import IndustryDetail from "../../components/industries-we-serve/IndustryDetail";
import Footer from "../../layouts/Footer";
import Header from "../../layouts/Header";

const industries = industriesData.industryDirectory.industries;

export function generateStaticParams() {
  return industries.map(({ id }) => ({ industryId: id }));
}

export default function IndustryPage({
  params,
}: {
  params: Promise<{ industryId: string }>;
}) {
  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <IndustryPageContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

async function IndustryPageContent({
  params,
}: {
  params: Promise<{ industryId: string }>;
}) {
  const { industryId } = await params;
  const industry = industryDetails[industryId as keyof typeof industryDetails];
  if (!industry || !industries.some(({ id }) => id === industryId)) notFound();

  const industryLinks = industries.map(({ id, name }) => ({ id, name }));

  return <IndustryDetail industry={industry} industries={industryLinks} />;
}