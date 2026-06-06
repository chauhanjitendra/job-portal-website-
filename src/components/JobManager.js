"use client";

import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  company: "",
  location: "",
  type: "Full-time",
  category: "Engineering",
  salary: "",
  description: "",
};

export default function JobManager() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    const response = await fetch("/api/jobs");
    const data = await response.json();
    setJobs(data.jobs);
  }

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const url = editingId ? `/api/jobs/${editingId}` : "/api/jobs";
    const method = editingId ? "PUT" : "POST";
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      setMessage("Sirf admin job add ya update kar sakta hai.");
      return;
    }

    setForm(emptyForm);
    setEditingId(null);
    setMessage(editingId ? "Job update ho gayi." : "Job add ho gayi.");
    await loadJobs();
  }

  function editJob(job) {
    setEditingId(job.id);
    setForm({
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      category: job.category,
      salary: job.salary,
      description: job.description,
    });
  }

  async function deleteJob(id) {
    const response = await fetch(`/api/jobs/${id}`, { method: "DELETE" });

    if (!response.ok) {
      setMessage("Sirf admin job delete kar sakta hai.");
      return;
    }

    setMessage("Job delete ho gayi.");
    await loadJobs();
  }

  return (
    <div className="grid gap-6">
      <form
        className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
        onSubmit={handleSubmit}
      >
        <h2 className="text-lg font-semibold text-slate-950">
          {editingId ? "Edit Job" : "Add New Job"}
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          <input
            className="input"
            name="title"
            onChange={handleChange}
            placeholder="Job title"
            required
            value={form.title}
          />
          <input
            className="input"
            name="company"
            onChange={handleChange}
            placeholder="Company"
            required
            value={form.company}
          />
          <input
            className="input"
            name="location"
            onChange={handleChange}
            placeholder="Location"
            required
            value={form.location}
          />
          <input
            className="input"
            name="salary"
            onChange={handleChange}
            placeholder="Salary"
            required
            value={form.salary}
          />
          <select
            className="input"
            name="type"
            onChange={handleChange}
            value={form.type}
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Remote</option>
            <option>Hybrid</option>
          </select>
          <select
            className="input"
            name="category"
            onChange={handleChange}
            value={form.category}
          >
            <option>Engineering</option>
            <option>Design</option>
            <option>Data</option>
            <option>Human Resources</option>
            <option>Marketing</option>
          </select>
        </div>
        <textarea
          className="input min-h-24"
          name="description"
          onChange={handleChange}
          placeholder="Job description"
          required
          value={form.description}
        />
        {message ? <p className="text-sm font-semibold text-teal-700">{message}</p> : null}
        <div className="flex flex-wrap gap-2">
          <button className="button-primary" type="submit">
            {editingId ? "Save Changes" : "Add Job"}
          </button>
          {editingId ? (
            <button
              className="button-secondary"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              type="button"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <article
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            key={job.id}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium text-teal-700">
                  {job.company}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-slate-950">
                  {job.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {job.location} - {job.type} - {job.applicants} applicants
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  className="button-secondary"
                  onClick={() => editJob(job)}
                  type="button"
                >
                  Edit
                </button>
                <button
                  className="button-danger"
                  onClick={() => deleteJob(job.id)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
