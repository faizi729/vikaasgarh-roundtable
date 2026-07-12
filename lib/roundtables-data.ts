export type {
  Partner,
  Panelist,
  ProfileIcon,
  Roundtable,
  RoundtableMode,
  RoundtablePublishStatus,
  RoundtableStatus,
} from "@/lib/types";

export {
  getPartners,
  getPanelists,
  getRoundtables,
} from "@/lib/store";

import { getRoundtables } from "@/lib/store";
import type { RoundtableStatus } from "@/lib/types";
import { isRoundtablePubliclyVisible } from "@/lib/roundtable-publish";

export async function getPublicRoundtables() {
  const roundtables = await getRoundtables();
  return roundtables.filter(isRoundtablePubliclyVisible);
}

export async function getRoundtableBySlug(slug: string, options?: { allowUnpublished?: boolean }) {
  const roundtables = await getRoundtables();
  const roundtable = roundtables.find((entry) => entry.slug === slug);

  if (!roundtable) return undefined;
  if (!options?.allowUnpublished && !isRoundtablePubliclyVisible(roundtable)) {
    return undefined;
  }

  return roundtable;
}

export async function getRoundtableById(id: string) {
  const roundtables = await getRoundtables();
  return roundtables.find((roundtable) => roundtable.id === id);
}

export async function getRoundtablesByStatus(status: RoundtableStatus, options?: { includeUnpublished?: boolean }) {
  const roundtables = await getRoundtables();
  return roundtables.filter((roundtable) => {
    if (roundtable.status !== status) return false;
    if (options?.includeUnpublished) return true;
    return isRoundtablePubliclyVisible(roundtable);
  });
}

export async function getUpcomingRoundtables() {
  return getRoundtablesByStatus("upcoming");
}

export async function getPastRoundtables() {
  return getRoundtablesByStatus("past");
}

export async function hasRoundtableEvents() {
  const roundtables = await getRoundtables();
  return roundtables.some(isRoundtablePubliclyVisible);
}
