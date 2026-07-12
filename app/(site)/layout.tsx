import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { UtilityBar } from "@/components/utility-bar";
import { getCurrentUser, toPublicUser } from "@/lib/auth";
import { hasRoundtableEvents } from "@/lib/roundtables-data";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showRoundtables, user] = await Promise.all([
    hasRoundtableEvents(),
    getCurrentUser(),
  ]);

  return (
    <div className="flex min-h-full flex-col">
      <UtilityBar />
      <Navbar
        showRoundtables={showRoundtables}
        user={user ? toPublicUser(user) : null}
      />
      <div className="flex-1">{children}</div>
      <Footer showRoundtables={showRoundtables} />
    </div>
  );
}
