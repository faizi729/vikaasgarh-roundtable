import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getPartners, savePartners } from "@/lib/store";
import type { Partner } from "@/lib/types";

export async function GET() {
  const partners = await getPartners();
  return NextResponse.json(partners);
}

export async function POST(request: Request) {
  const body = (await request.json()) as Omit<Partner, "id">;
  const partners = await getPartners();

  const partner: Partner = {
    id: randomUUID(),
    logo: body.logo ?? "",
    name: body.name,
    website: body.website,
  };

  partners.push(partner);
  await savePartners(partners);
  return NextResponse.json(partner, { status: 201 });
}
