import { EventDetailAdmin } from "@/components/admin/event-detail-admin";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function AdminEventDetailPage({ params }: Props) {
  const { id } = await params;
  return <EventDetailAdmin eventId={id} />;
}
