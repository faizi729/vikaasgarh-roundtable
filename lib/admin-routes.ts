export const ADMIN_ROUTES = {
  home: "/admin",
  roundtableOverview: "/admin/core/roundtable",
  roundtableEvents: "/admin/core/roundtable/events",
  roundtablePanelists: "/admin/core/roundtable/panelists",
  roundtablePartners: "/admin/core/roundtable/partners",
  roundtableSponsors: "/admin/core/roundtable/sponsors",
  publicRoundtable: "/roundtable",
} as const;

export function roundtableEventPath(id: string) {
  return `/admin/core/roundtable/events/${id}`;
}
