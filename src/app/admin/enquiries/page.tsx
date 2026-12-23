import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listEnquiries } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiriesClient } from "@/components/admin/EnquiriesClient";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Contact & Demo Enquiries"
      subtitle="Track, qualify, and manage incoming software leads and demo requests."
    >
      <EnquiriesClient initialEnquiries={listEnquiries()} canDelete={session.role === "admin"} />
    </AdminShell>
  );
}
