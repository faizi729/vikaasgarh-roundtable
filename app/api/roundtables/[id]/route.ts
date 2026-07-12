import { NextResponse } from "next/server";
import { normalizeRoundtable } from "@/lib/roundtable-normalize";
import { getRoundtableById, getRoundtables, saveRoundtables, slugify } from "@/lib/store";
import type { Roundtable } from "@/lib/types";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const roundtable = await getRoundtableById(id);

  if (!roundtable) {
    return NextResponse.json({ error: "Roundtable not found" }, { status: 404 });
  }

  return NextResponse.json(roundtable);
}

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  const body = (await request.json()) as Partial<Roundtable> & {
    title: string;
    slug?: string;
  };
  const roundtables = await getRoundtables();
  const index = roundtables.findIndex((r) => r.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Roundtable not found" }, { status: 404 });
  }

  const existing = normalizeRoundtable(roundtables[index]);
  const slug = body.slug?.trim() || slugify(body.title);
  if (roundtables.some((r) => r.slug === slug && r.id !== id)) {
    return NextResponse.json({ error: "Slug already exists" }, { status: 400 });
  }

  const updated = normalizeRoundtable({
    ...existing,
    slug,
    title: body.title,
    image: body.image ?? existing.image,
    date: body.date ?? existing.date,
    day: body.day ?? existing.day,
    time: body.time ?? existing.time,
    mode: body.mode ?? existing.mode,
    location: body.location,
    platform: body.platform,
    status: body.status ?? existing.status,
    publishStatus: body.publishStatus ?? existing.publishStatus ?? "published",
    recordingUrl: body.recordingUrl,
    description: body.description ?? existing.description,
  });

  roundtables[index] = updated;
  await saveRoundtables(roundtables);
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  const roundtables = await getRoundtables();
  const filtered = roundtables.filter((r) => r.id !== id);

  if (filtered.length === roundtables.length) {
    return NextResponse.json({ error: "Roundtable not found" }, { status: 404 });
  }

  await saveRoundtables(filtered);
  return NextResponse.json({ success: true });
}
