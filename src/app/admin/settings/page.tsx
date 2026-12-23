import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getSiteSettingsBundle } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsClient } from "@/components/admin/SettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const bundle = getSiteSettingsBundle();
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Navigation, Footer & Site Settings"
      subtitle="Control menus, contact details, Google Maps, WhatsApp, footer copy, and social links."
    >
      <SettingsClient
        initialCompany={bundle.company_info}
        initialNav={bundle.navigation}
        initialFooter={bundle.footer}
        initialSocial={bundle.social_links}
        isAdmin={session.role === "admin"}
      />
    </AdminShell>
  );
}
