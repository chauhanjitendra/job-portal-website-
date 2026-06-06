import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import { getJobs } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <p className="section-kicker">Open positions</p>
          <h1 className="section-title">Browse Jobs</h1>
        </div>
        <form className="mb-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_180px_160px]">
          <input
            className="input"
            placeholder="Search by job title or company"
            type="search"
          />
          <select className="input" defaultValue="">
            <option value="">All categories</option>
            <option>Engineering</option>
            <option>Design</option>
            <option>Data</option>
            <option>Human Resources</option>
          </select>
          <button className="button-primary" type="button">
            Search
          </button>
        </form>
        <div className="grid gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </main>
    </div>
  );
}
