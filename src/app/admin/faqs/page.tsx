import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listFaqs } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { FaqsClient } from "@/components/admin/FaqsClient";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="FAQs Manager"
      subtitle="Manage frequently asked questions displayed on the Contact page."
    >
      <FaqsClient initialItems={listFaqs(false)} canDelete={session.role === "admin"} />
    </AdminShell>
  );
}
