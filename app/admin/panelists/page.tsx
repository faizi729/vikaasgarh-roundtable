import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

export default function LegacyPanelistsRedirect() {
  redirect(ADMIN_ROUTES.roundtablePanelists);
}
