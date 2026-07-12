import type { Roundtable, RoundtablePublishStatus } from "@/lib/types";

export function getRoundtablePublishStatus(
  roundtable: Pick<Roundtable, "publishStatus">,
): RoundtablePublishStatus {
  return roundtable.publishStatus ?? "published";
}

export function isRoundtablePubliclyVisible(
  roundtable: Pick<Roundtable, "publishStatus">,
): boolean {
  return getRoundtablePublishStatus(roundtable) === "published";
}

export function getPublishStatusLabel(status: RoundtablePublishStatus): string {
  switch (status) {
    case "published":
      return "Published";
    case "draft":
      return "Draft";
    case "unpublished":
      return "Unpublished";
  }
}

export function getRoundtableOrdinal(index: number): string {
  const value = index + 1;
  const mod10 = value % 10;
  const mod100 = value % 100;

  if (mod10 === 1 && mod100 !== 11) return `${value}st`;
  if (mod10 === 2 && mod100 !== 12) return `${value}nd`;
  if (mod10 === 3 && mod100 !== 13) return `${value}rd`;
  return `${value}th`;
}

export function getRoundtableCardTitle(index: number, title: string): string {
  return `${getRoundtableOrdinal(index)} ${title}`;
}

export function getRoundtablePublicPath(slug: string, preview = false): string {
  const path = `/roundtable/details/${slug}`;
  return preview ? `${path}?preview=true` : path;
}
