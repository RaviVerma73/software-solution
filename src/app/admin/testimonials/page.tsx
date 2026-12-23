import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listTestimonials } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { TestimonialsClient } from "@/components/admin/TestimonialsClient";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Client Testimonials"
      subtitle="Manage social proof displayed across the website."
    >
      <TestimonialsClient initialItems={listTestimonials(false)} canDelete={session.role === "admin"} />
    </AdminShell>
  );
}
