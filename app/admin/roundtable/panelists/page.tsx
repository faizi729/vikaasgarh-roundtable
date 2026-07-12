import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

export default function LegacyRoundtablePanelistsRedirect() {
  redirect(ADMIN_ROUTES.roundtablePanelists);
}
