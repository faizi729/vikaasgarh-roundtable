import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface-muted lg:pl-64">
      <AdminSidebar />
      <main className="mx-auto w-full max-w-[1320px] px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
