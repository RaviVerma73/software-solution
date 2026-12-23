import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  FileText,
  Mail,
  Package,
  Plus,
  SearchCheck,
  TrendingUp,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { getDashboardStats } from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const stats = getDashboardStats();
  const { totals, enquiryByStatus, productsByCategory, recentEnquiries } = stats;

  const kpis = [
    {
      label: "Software Products",
      value: totals.productsTotal,
      sub: `${totals.productsPublished} published live`,
      icon: Package,
      color: "from-blue-600 to-cyan-500",
      href: "/admin/products",
    },
    {
      label: "Total Enquiries",
      value: totals.enquiriesTotal,
      sub: `${totals.enquiriesNew} new · ${totals.enquiriesDemo} demos`,
      icon: Mail,
      color: "from-purple-600 to-indigo-600",
      href: "/admin/enquiries",
    },
    {
      label: "Blog Articles",
      value: totals.blogsTotal,
      sub: `${totals.blogsPublished} published`,
      icon: FileText,
      color: "from-cyan-500 to-teal-500",
      href: "/admin/blogs",
    },
    {
      label: "SEO Health Score",
      value: `${totals.seoHealthScore}%`,
      sub: `${totals.indexedCount}/${totals.seoEntries} indexed`,
      icon: SearchCheck,
      color: "from-emerald-500 to-cyan-500",
      href: "/admin/seo",
    },
  ];

  const statusBadge: Record<string, string> = {
    new: "bg-blue-100 text-blue-700",
    contacted: "bg-amber-100 text-amber-700",
    qualified: "bg-purple-100 text-purple-700",
    closed: "bg-emerald-100 text-emerald-700",
  };

  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Dashboard Analytics"
      subtitle="Live overview of your software catalog, leads, content, and search engine health."
      actions={
        <>
          <Link
            href="/admin/seo"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <SearchCheck className="h-4 w-4 text-blue-600" />
            SEO Center
          </Link>
          <Link
            href="/admin/products"
            className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            Manage Products
          </Link>
        </>
      }
    >
      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              href={kpi.href}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {kpi.label}
                </p>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${kpi.color} text-white shadow-md`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-[#071029]">
                {kpi.value}
              </p>
              <p className="mt-1 flex items-center justify-between text-xs text-slate-500">
                <span>{kpi.sub}</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </p>
            </Link>
          );
        })}
      </div>

      {/* Analytics Row */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Enquiry Pipeline */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#071029]">Lead Pipeline</h2>
              <p className="text-xs text-slate-500">Distribution of enquiries by status</p>
            </div>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <div className="space-y-4">
            {["new", "contacted", "qualified", "closed"].map((st) => {
              const found = enquiryByStatus.find((x) => x.status === st);
              const count = found?.count ?? 0;
              const pct =
                totals.enquiriesTotal > 0
                  ? Math.round((count / totals.enquiriesTotal) * 100)
                  : 0;
              return (
                <div key={st}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                    <span className="capitalize text-slate-700">{st}</span>
                    <span className="text-slate-500">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600"
                      style={{ width: `${Math.max(pct, count > 0 ? 8 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Products by Category */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#071029]">Catalog Coverage</h2>
              <p className="text-xs text-slate-500">Products across software categories</p>
            </div>
            <Package className="h-5 w-5 text-purple-600" />
          </div>
          <div className="space-y-3">
            {productsByCategory.map((cat) => (
              <div
                key={cat.name}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-2.5"
              >
                <span className="text-sm font-medium text-slate-700">{cat.name}</span>
                <span className="rounded-full bg-blue-100 px-3 py-0.5 text-xs font-bold text-blue-700">
                  {cat.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Enquiries Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-[#071029]">Recent Enquiries</h2>
          <Link href="/admin/enquiries" className="text-xs font-semibold text-blue-600 hover:underline">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Type / Product</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentEnquiries.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/60">
                  <td className="px-6 py-3.5">
                    <p className="font-semibold text-[#071029]">{e.name}</p>
                    <p className="text-xs text-slate-500">{e.company || e.email}</p>
                  </td>
                  <td className="px-6 py-3.5">
                    <p className="font-medium text-slate-700 capitalize">{e.type}</p>
                    <p className="text-xs text-slate-500">{e.product_name || e.subject}</p>
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        statusBadge[e.status] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {e.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-xs text-slate-500">
                    {formatDate(e.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
