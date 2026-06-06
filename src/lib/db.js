import { promises as fs } from "fs";
import path from "path";

const databasePath = path.join(process.cwd(), "data", "database.json");

async function readDatabase() {
  const file = await fs.readFile(databasePath, "utf8");
  return JSON.parse(file);
}

async function writeDatabase(database) {
  await fs.writeFile(databasePath, JSON.stringify(database, null, 2));
}

export async function getJobs() {
  const database = await readDatabase();
  return database.jobs;
}

export async function getJobById(id) {
  const jobs = await getJobs();
  return jobs.find((job) => job.id === id);
}

export async function createJob(payload) {
  const database = await readDatabase();
  const job = {
    id: `${slugify(payload.title)}-${Date.now()}`,
    title: payload.title,
    company: payload.company,
    location: payload.location,
    type: payload.type,
    category: payload.category,
    salary: payload.salary,
    posted: "Just now",
    applicants: 0,
    description: payload.description,
    requirements: payload.requirements?.length
      ? payload.requirements
      : ["Requirements will be updated by admin."],
  };

  database.jobs.unshift(job);
  await writeDatabase(database);
  return job;
}

export async function updateJob(id, payload) {
  const database = await readDatabase();
  const index = database.jobs.findIndex((job) => job.id === id);

  if (index === -1) {
    return null;
  }

  database.jobs[index] = {
    ...database.jobs[index],
    ...payload,
  };
  await writeDatabase(database);
  return database.jobs[index];
}

export async function deleteJob(id) {
  const database = await readDatabase();
  const nextJobs = database.jobs.filter((job) => job.id !== id);

  if (nextJobs.length === database.jobs.length) {
    return false;
  }

  database.jobs = nextJobs;
  await writeDatabase(database);
  return true;
}

export async function getApplications() {
  const database = await readDatabase();
  return database.applications;
}

export async function findUserByEmail(email) {
  const database = await readDatabase();
  return database.users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );
}

export async function createUser({ name, email, password }) {
  const database = await readDatabase();
  const exists = database.users.some(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );

  if (exists) {
    return null;
  }

  const user = {
    id: `${slugify(name)}-${Date.now()}`,
    name,
    email,
    password,
    role: "user",
  };

  database.users.push(user);
  await writeDatabase(database);
  return user;
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
