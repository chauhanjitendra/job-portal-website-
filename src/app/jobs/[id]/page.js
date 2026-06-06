import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { getJobById } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function JobDetailPage({ params }) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <Link className="text-sm font-semibold text-teal-700" href="/jobs">
            Back to jobs
          </Link>
          <p className="mt-6 text-sm font-medium text-teal-700">{job.company}</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">{job.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
            <span className="tag">{job.location}</span>
            <span className="tag">{job.type}</span>
            <span className="tag">{job.category}</span>
            <span className="tag">{job.salary}</span>
          </div>
          <h2 className="mt-8 text-lg font-semibold text-slate-950">
            Job Description
          </h2>
          <p className="mt-3 leading-7 text-slate-600">{job.description}</p>
          <h2 className="mt-8 text-lg font-semibold text-slate-950">
            Requirements
          </h2>
          <ul className="mt-3 grid gap-3 text-slate-600">
            {job.requirements.map((requirement) => (
              <li key={requirement} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-teal-600" />
                <span>{requirement}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-950">Apply Now</h2>
          <form className="mt-5 grid gap-4">
            <input className="input" placeholder="Full name" />
            <input className="input" placeholder="Email address" type="email" />
            <input className="input" placeholder="Portfolio or LinkedIn URL" />
            <textarea
              className="input min-h-28"
              placeholder="Short cover message"
            />
            <button className="button-primary" type="button">
              Submit Application
            </button>
          </form>
        </aside>
      </main>
    </div>
  );
}
