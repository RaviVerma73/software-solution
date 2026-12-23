import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listCategories, listProducts } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductsManagerClient } from "@/components/admin/ProductsManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const products = listProducts();
  const categories = listCategories("product");

  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Software Products Manager"
      subtitle="Add, edit, delete, feature, and upload visuals for all products."
    >
      <ProductsManagerClient
        initialProducts={products}
        categories={categories}
        canDelete={session.role === "admin"}
      />
    </AdminShell>
  );
}
