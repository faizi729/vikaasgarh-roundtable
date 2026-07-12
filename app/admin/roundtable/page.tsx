import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

export default function LegacyRoundtableIndexRedirect() {
  redirect(ADMIN_ROUTES.roundtableOverview);
}
