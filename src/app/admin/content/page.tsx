import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getSiteSettingsBundle } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { ContentClient } from "@/components/admin/ContentClient";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const bundle = getSiteSettingsBundle();
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Page Content & Images"
      subtitle="Dynamically edit Homepage hero, CTAs, About Us mission, vision, and banners."
    >
      <ContentClient
        initialHome={bundle.home_content}
        initialAbout={bundle.about_content}
        isAdmin={session.role === "admin"}
      />
    </AdminShell>
  );
}
