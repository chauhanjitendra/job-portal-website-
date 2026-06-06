import Link from "next/link";

export default function JobCard({ job }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-700">{job.company}</p>
          <h3 className="mt-1 text-xl font-semibold text-slate-950">
            {job.title}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
            <span className="tag">{job.location}</span>
            <span className="tag">{job.type}</span>
            <span className="tag">{job.category}</span>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <p className="font-semibold text-slate-950">{job.salary}</p>
          <p className="mt-1 text-sm text-slate-500">{job.posted}</p>
        </div>
      </div>
      <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">
        {job.description}
      </p>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm text-slate-500">{job.applicants} applicants</span>
        <Link className="button-secondary" href={`/jobs/${job.id}`}>
          View job
        </Link>
      </div>
    </article>
  );
}
