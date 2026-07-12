import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { normalizeRoundtable } from "@/lib/roundtable-normalize";
import { getRoundtableById, getRoundtables, saveRoundtables, slugify } from "@/lib/store";

type Params = { params: Promise<{ id: string }> };

function buildDuplicateSlug(baseSlug: string, roundtables: { slug: string }[]): string {
  let candidate = `${baseSlug}-copy`;
  let counter = 2;

  while (roundtables.some((entry) => entry.slug === candidate)) {
    candidate = `${baseSlug}-copy-${counter}`;
    counter += 1;
  }

  return candidate;
}

export async function POST(_request: Request, { params }: Params) {
  const { id } = await params;
  const existing = await getRoundtableById(id);

  if (!existing) {
    return NextResponse.json({ error: "Roundtable not found" }, { status: 404 });
  }

  const roundtables = await getRoundtables();
  const slug = buildDuplicateSlug(existing.slug, roundtables);
  const title = existing.title.endsWith(" (Copy)")
    ? existing.title
    : `${existing.title} (Copy)`;

  const duplicate = normalizeRoundtable({
    ...existing,
    id: randomUUID(),
    slug,
    title,
    publishStatus: "draft",
  });

  roundtables.push(duplicate);
  await saveRoundtables(roundtables);

  return NextResponse.json(duplicate, { status: 201 });
}
