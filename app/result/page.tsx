import CardRewardSearch from "@/components/CardRewardSearch";

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ shop?: string | string[] }>;
}) {
  const { shop } = await searchParams;
  return <CardRewardSearch resultOnly initialMerchant={typeof shop === "string" ? shop : undefined} />;
}
