import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getPanelists, savePanelists } from "@/lib/store";
import type { Panelist } from "@/lib/types";

export async function GET() {
  const panelists = await getPanelists();
  return NextResponse.json(panelists);
}

export async function POST(request: Request) {
  const body = (await request.json()) as Omit<Panelist, "id">;
  const panelists = await getPanelists();

  const panelist: Panelist = {
    id: randomUUID(),
    photo: body.photo ?? "",
    fullName: body.fullName,
    designation: body.designation,
    organization: body.organization,
    profileIcons: body.profileIcons ?? [],
  };

  panelists.push(panelist);
  await savePanelists(panelists);
  return NextResponse.json(panelist, { status: 201 });
}
