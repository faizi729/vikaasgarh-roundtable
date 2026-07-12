import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { emptyRoundtableCollections, normalizeRoundtable } from "@/lib/roundtable-normalize";
import { getRoundtables, saveRoundtables, slugify } from "@/lib/store";
import type { Roundtable } from "@/lib/types";

export async function GET() {
  const roundtables = await getRoundtables();
  return NextResponse.json(roundtables);
}

export async function POST(request: Request) {
  const body = (await request.json()) as Omit<
    Roundtable,
    "id" | "slug" | keyof ReturnType<typeof emptyRoundtableCollections>
  > & {
    slug?: string;
  };
  const roundtables = await getRoundtables();

  const slug = body.slug?.trim() || slugify(body.title);
  if (roundtables.some((r) => r.slug === slug)) {
    return NextResponse.json({ error: "Slug already exists" }, { status: 400 });
  }

  const roundtable = normalizeRoundtable({
    id: randomUUID(),
    slug,
    title: body.title,
    image: body.image,
    date: body.date,
    day: body.day,
    time: body.time,
    mode: body.mode,
    location: body.location,
    platform: body.platform,
    status: body.status,
    publishStatus: body.publishStatus ?? "draft",
    recordingUrl: body.recordingUrl,
    description: body.description,
    ...emptyRoundtableCollections(),
  });

  roundtables.push(roundtable);
  await saveRoundtables(roundtables);
  return NextResponse.json(roundtable, { status: 201 });
}
