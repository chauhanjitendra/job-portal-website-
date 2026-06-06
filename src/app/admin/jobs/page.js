import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";
import AdminGuard from "@/components/AdminGuard";
import JobManager from "@/components/JobManager";

export default function ManageJobsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr]">
        <AdminGuard>
          <AdminSidebar />
          <section>
            <div className="mb-6">
              <p className="section-kicker">Employer tools</p>
              <h1 className="section-title">Manage Jobs</h1>
            </div>
            <JobManager />
          </section>
        </AdminGuard>
      </main>
    </div>
  );
}
