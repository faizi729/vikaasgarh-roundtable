import { NextResponse } from "next/server";
import { getPanelists, savePanelists } from "@/lib/store";
import type { Panelist } from "@/lib/types";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  const body = (await request.json()) as Omit<Panelist, "id">;
  const panelists = await getPanelists();
  const index = panelists.findIndex((p) => p.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Panelist not found" }, { status: 404 });
  }

  panelists[index] = { id, ...body };
  await savePanelists(panelists);
  return NextResponse.json(panelists[index]);
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  const panelists = await getPanelists();
  const filtered = panelists.filter((p) => p.id !== id);

  if (filtered.length === panelists.length) {
    return NextResponse.json({ error: "Panelist not found" }, { status: 404 });
  }

  await savePanelists(filtered);
  return NextResponse.json({ success: true });
}
