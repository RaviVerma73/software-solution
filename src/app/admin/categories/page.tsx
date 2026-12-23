import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listCategories } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { CategoriesClient } from "@/components/admin/CategoriesClient";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Categories"
      subtitle="Organize software products and blog articles."
    >
      <CategoriesClient initialCategories={listCategories()} canDelete={session.role === "admin"} />
    </AdminShell>
  );
}
