import { notFound } from "next/navigation";
import { RoundtableDetailView } from "@/components/roundtable-detail-view";
import { getRoundtableBySlug } from "@/lib/roundtables-data";

type Props = {
  params: Promise<{ "roundtable-title-slug": string }>;
  searchParams: Promise<{ preview?: string }>;
};

export default async function RoundtableDetailsPage({ params, searchParams }: Props) {
  const { "roundtable-title-slug": slug } = await params;
  const { preview } = await searchParams;
  const roundtable = await getRoundtableBySlug(slug, {
    allowUnpublished: preview === "true",
  });

  if (!roundtable) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col bg-surface-muted vg-page">
      <div className="vg-container">
        <RoundtableDetailView roundtable={roundtable} />
      </div>
    </main>
  );
}
