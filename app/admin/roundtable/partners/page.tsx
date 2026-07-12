import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

export default function LegacyRoundtablePartnersRedirect() {
  redirect(ADMIN_ROUTES.roundtablePartners);
}
