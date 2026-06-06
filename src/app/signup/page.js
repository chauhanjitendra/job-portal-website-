"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/components/AuthProvider";

export default function SignUpPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = await signUp({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    router.push("/jobs");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto flex max-w-6xl justify-center px-4 py-12 sm:px-6">
        <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="section-kicker">Create account</p>
          <h1 className="section-title">Sign Up</h1>
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            <input
              className="input"
              name="name"
              placeholder="Full name"
              required
            />
            <input
              className="input"
              name="email"
              placeholder="Email address"
              required
              type="email"
            />
            <input
              className="input"
              minLength="6"
              name="password"
              placeholder="Password"
              required
              type="password"
            />
            {error ? <p className="text-sm font-semibold text-rose-700">{error}</p> : null}
            <button className="button-primary" type="submit">
              Sign Up
            </button>
          </form>
          <p className="mt-5 text-sm text-slate-600">
            Already account hai?{" "}
            <Link className="font-semibold text-teal-700" href="/signin">
              Sign in
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
