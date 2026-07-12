import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

export default function LegacyRoundtablesRedirect() {
  redirect(ADMIN_ROUTES.roundtableEvents);
}
