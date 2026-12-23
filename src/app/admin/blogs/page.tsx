import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listBlogs, listCategories } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogsClient } from "@/components/admin/BlogsClient";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Blog Posts Manager"
      subtitle="Publish SEO-friendly articles, tutorials, and product insights."
    >
      <BlogsClient
        initialBlogs={listBlogs()}
        categories={listCategories("blog")}
        canDelete={session.role === "admin"}
      />
    </AdminShell>
  );
}
