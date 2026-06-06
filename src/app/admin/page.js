import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";
import AdminGuard from "@/components/AdminGuard";
import { getApplications, getJobs } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const jobs = await getJobs();
  const applications = await getApplications();
  const totalApplicants = jobs.reduce((sum, job) => sum + job.applicants, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr]">
        <AdminGuard>
          <AdminSidebar />
          <section>
            <div className="mb-6">
              <p className="section-kicker">Overview</p>
              <h1 className="section-title">Dashboard</h1>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="stat-card">
                <p className="stat-number">{jobs.length}</p>
                <p className="stat-label">Active jobs</p>
              </div>
              <div className="stat-card">
                <p className="stat-number">{totalApplicants}</p>
                <p className="stat-label">Total applicants</p>
              </div>
              <div className="stat-card">
                <p className="stat-number">3</p>
                <p className="stat-label">Interviews today</p>
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-950">
                Recent Applications
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Applied</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((application) => (
                      <tr key={application.id}>
                        <td>{application.candidate}</td>
                        <td>{application.role}</td>
                        <td>
                          <span className="status">{application.status}</span>
                        </td>
                        <td>{application.applied}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </AdminGuard>
      </main>
    </div>
  );
}
