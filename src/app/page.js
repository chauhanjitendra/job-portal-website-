import Link from "next/link";
import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import { getJobs } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const jobs = await getJobs();
  const featuredJobs = jobs.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
                Job portal with admin panel
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                Find jobs, manage openings, and review applicants in one place.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                A Next.js and JavaScript starter for a real hiring platform:
                job listings for candidates and admin workflows for employers.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className="button-primary" href="/jobs">
                  Browse Jobs
                </Link>
                <Link className="button-secondary" href="/signup">
                  Create Account
                </Link>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
              <p className="text-sm text-teal-200">Today&apos;s activity</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-3xl font-bold">{jobs.length}</p>
                  <p className="text-sm text-slate-300">Open roles</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">104</p>
                  <p className="text-sm text-slate-300">Applications</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">18</p>
                  <p className="text-sm text-slate-300">Interviews</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">7</p>
                  <p className="text-sm text-slate-300">New hires</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Featured openings</p>
              <h2 className="section-title">Latest Jobs</h2>
            </div>
            <Link className="text-sm font-semibold text-teal-700" href="/jobs">
              View all
            </Link>
          </div>
          <div className="grid gap-4">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
