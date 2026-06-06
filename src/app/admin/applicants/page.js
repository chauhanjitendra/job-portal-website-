import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";
import AdminGuard from "@/components/AdminGuard";
import { getApplications } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ApplicantsPage() {
  const applications = await getApplications();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr]">
        <AdminGuard>
          <AdminSidebar />
          <section>
            <div className="mb-6">
              <p className="section-kicker">Candidate pipeline</p>
              <h1 className="section-title">Applicants</h1>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Candidate</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((application) => (
                      <tr key={application.id}>
                        <td>{application.id}</td>
                        <td>{application.candidate}</td>
                        <td>{application.email}</td>
                        <td>{application.role}</td>
                        <td>
                          <span className="status">{application.status}</span>
                        </td>
                        <td>
                          <button className="button-secondary" type="button">
                            Review
                          </button>
                        </td>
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
