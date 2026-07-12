import { NextResponse } from "next/server";
import {
  addRoundtableCollectionItem,
  getRoundtableCollection,
  isEventCollection,
} from "@/lib/roundtable-collections";
import type { EventCollectionKey } from "@/lib/types";

type Params = { params: Promise<{ id: string; collection: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { id, collection } = await params;

  if (!isEventCollection(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const items = await getRoundtableCollection(id, collection);
  if (!items) {
    return NextResponse.json({ error: "Roundtable not found" }, { status: 404 });
  }

  return NextResponse.json(items);
}

export async function POST(request: Request, { params }: Params) {
  const { id, collection } = await params;

  if (!isEventCollection(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const body = await request.json();
  const item = await addRoundtableCollectionItem(
    id,
    collection as EventCollectionKey,
    body,
  );

  if (!item) {
    return NextResponse.json({ error: "Roundtable not found" }, { status: 404 });
  }

  return NextResponse.json(item, { status: 201 });
}
