import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listServices } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { ServicesClient } from "@/components/admin/ServicesClient";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Services Manager"
      subtitle="Manage engineering, design, ERP, and digital transformation services."
    >
      <ServicesClient initialServices={listServices(false)} canDelete={session.role === "admin"} />
    </AdminShell>
  );
}
