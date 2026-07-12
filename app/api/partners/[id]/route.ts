import { NextResponse } from "next/server";
import { getPartners, savePartners } from "@/lib/store";
import type { Partner } from "@/lib/types";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  const body = (await request.json()) as Omit<Partner, "id">;
  const partners = await getPartners();
  const index = partners.findIndex((p) => p.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Partner not found" }, { status: 404 });
  }

  partners[index] = { id, ...body };
  await savePartners(partners);
  return NextResponse.json(partners[index]);
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  const partners = await getPartners();
  const filtered = partners.filter((p) => p.id !== id);

  if (filtered.length === partners.length) {
    return NextResponse.json({ error: "Partner not found" }, { status: 404 });
  }

  await savePartners(filtered);
  return NextResponse.json({ success: true });
}
