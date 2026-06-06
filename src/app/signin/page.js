"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/components/AuthProvider";

export default function SignInPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = await signIn(formData.get("email"), formData.get("password"));

    if (!result.ok) {
      setError(result.message);
      return;
    }

    router.push(result.user.role === "admin" ? "/admin" : "/jobs");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto flex max-w-6xl justify-center px-4 py-12 sm:px-6">
        <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="section-kicker">Welcome back</p>
          <h1 className="section-title">Sign In</h1>
          <p className="mt-3 text-sm text-slate-600">
            Admin demo: admin@hirestack.com / admin123
          </p>
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            <input
              className="input"
              name="email"
              placeholder="Email address"
              required
              type="email"
            />
            <input
              className="input"
              name="password"
              placeholder="Password"
              required
              type="password"
            />
            {error ? <p className="text-sm font-semibold text-rose-700">{error}</p> : null}
            <button className="button-primary" type="submit">
              Sign In
            </button>
          </form>
          <p className="mt-5 text-sm text-slate-600">
            Account nahi hai?{" "}
            <Link className="font-semibold text-teal-700" href="/signup">
              Sign up
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
