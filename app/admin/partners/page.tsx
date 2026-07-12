import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/lib/admin-routes";

export default function LegacyPartnersRedirect() {
  redirect(ADMIN_ROUTES.roundtablePartners);
}
