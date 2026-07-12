import { NextResponse } from "next/server";
import {
  deleteRoundtableCollectionItem,
  isEventCollection,
  updateRoundtableCollectionItem,
} from "@/lib/roundtable-collections";
import type { EventCollectionKey } from "@/lib/types";

type Params = {
  params: Promise<{ id: string; collection: string; itemId: string }>;
};

export async function PUT(request: Request, { params }: Params) {
  const { id, collection, itemId } = await params;

  if (!isEventCollection(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const body = await request.json();
  const item = await updateRoundtableCollectionItem(
    id,
    collection as EventCollectionKey,
    itemId,
    body,
  );

  if (!item) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  return NextResponse.json(item);
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id, collection, itemId } = await params;

  if (!isEventCollection(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const deleted = await deleteRoundtableCollectionItem(
    id,
    collection as EventCollectionKey,
    itemId,
  );

  if (!deleted) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
