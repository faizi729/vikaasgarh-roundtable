import { randomUUID } from "crypto";
import { getRoundtableById, getRoundtables, saveRoundtables } from "@/lib/store";
import {
  normalizeRoundtable,
  type CollectionItemMap,
} from "@/lib/roundtable-normalize";
import type { EventCollectionKey, EventDiscussion } from "@/lib/types";

export {
  EVENT_COLLECTIONS,
  emptyRoundtableCollections,
  isEventCollection,
  normalizeRoundtable,
} from "@/lib/roundtable-normalize";

export async function getRoundtableCollection<K extends EventCollectionKey>(
  roundtableId: string,
  collection: K,
): Promise<CollectionItemMap[K][] | null> {
  const roundtable = await getRoundtableById(roundtableId);
  if (!roundtable) return null;
  return roundtable[collection] as CollectionItemMap[K][];
}

export async function addRoundtableCollectionItem<K extends EventCollectionKey>(
  roundtableId: string,
  collection: K,
  item: Omit<CollectionItemMap[K], "id"> & { id?: string },
): Promise<CollectionItemMap[K] | null> {
  const roundtables = await getRoundtables();
  const index = roundtables.findIndex((entry) => entry.id === roundtableId);
  if (index === -1) return null;

  const roundtable = normalizeRoundtable(roundtables[index]);
  const newItem = {
    ...item,
    id: item.id ?? randomUUID(),
  } as CollectionItemMap[K];

  if (collection === "discussions") {
    const discussion = newItem as EventDiscussion;
    if (!discussion.createdAt) {
      discussion.createdAt = new Date().toISOString();
    }
  }

  (roundtable[collection] as CollectionItemMap[K][]) = [
    ...(roundtable[collection] as CollectionItemMap[K][]),
    newItem,
  ];
  roundtables[index] = roundtable;
  await saveRoundtables(roundtables);
  return newItem;
}

export async function updateRoundtableCollectionItem<K extends EventCollectionKey>(
  roundtableId: string,
  collection: K,
  itemId: string,
  updates: Partial<CollectionItemMap[K]>,
): Promise<CollectionItemMap[K] | null> {
  const roundtables = await getRoundtables();
  const index = roundtables.findIndex((entry) => entry.id === roundtableId);
  if (index === -1) return null;

  const roundtable = normalizeRoundtable(roundtables[index]);
  const itemIndex = roundtable[collection].findIndex((entry) => entry.id === itemId);
  if (itemIndex === -1) return null;

  const updatedItem = {
    ...roundtable[collection][itemIndex],
    ...updates,
    id: itemId,
  } as CollectionItemMap[K];

  (roundtable[collection] as CollectionItemMap[K][]) = [
    ...(roundtable[collection] as CollectionItemMap[K][]).slice(0, itemIndex),
    updatedItem,
    ...(roundtable[collection] as CollectionItemMap[K][]).slice(itemIndex + 1),
  ];
  roundtables[index] = roundtable;
  await saveRoundtables(roundtables);
  return updatedItem;
}

export async function deleteRoundtableCollectionItem(
  roundtableId: string,
  collection: EventCollectionKey,
  itemId: string,
): Promise<boolean> {
  const roundtables = await getRoundtables();
  const index = roundtables.findIndex((entry) => entry.id === roundtableId);
  if (index === -1) return false;

  const roundtable = normalizeRoundtable(roundtables[index]);
  const nextItems = roundtable[collection].filter((entry) => entry.id !== itemId);
  if (nextItems.length === roundtable[collection].length) return false;

  (roundtable[collection] as { id: string }[]) = nextItems as { id: string }[];
  roundtables[index] = roundtable;
  await saveRoundtables(roundtables);
  return true;
}
