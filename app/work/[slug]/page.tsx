import { campaigns, getCampaign } from "@/lib/campaigns";
import { notFound } from "next/navigation";
import CaseStudy from "./CaseStudy";

export function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const c = getCampaign(params.slug);
  if (!c) return {};
  return { title: `${c.title} — Sanya Yadav`, description: c.intro };
}

export default function Page({ params }: { params: { slug: string } }) {
  const c = getCampaign(params.slug);
  if (!c) notFound();
  return <CaseStudy campaign={c} />;
}
