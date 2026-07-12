import { redirect } from "next/navigation";
import { roundtableEventPath } from "@/lib/admin-routes";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function LegacyEventDetailRedirect({ params }: Props) {
  const { id } = await params;
  redirect(roundtableEventPath(id));
}
