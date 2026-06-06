import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Admin Panel
      </p>
      <div className="grid gap-2">
        <Link className="admin-link" href="/admin">
          Dashboard
        </Link>
        <Link className="admin-link" href="/admin/jobs">
          Manage Jobs
        </Link>
        <Link className="admin-link" href="/admin/applicants">
          Applicants
        </Link>
      </div>
    </aside>
  );
}
