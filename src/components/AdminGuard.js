"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";

export default function AdminGuard({ children }) {
  const { isAdmin, isReady, user } = useAuth();

  if (!isReady) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-slate-600">Checking access...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="section-kicker">Admin access</p>
        <h1 className="section-title">Sign in required</h1>
        <p className="mt-3 max-w-xl text-slate-600">
          Admin panel dekhne ke liye pehle admin account se sign in karein.
        </p>
        <Link className="button-primary mt-6" href="/signin">
          Sign In
        </Link>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="section-kicker">Restricted</p>
        <h1 className="section-title">Only admin can open this page</h1>
        <p className="mt-3 max-w-xl text-slate-600">
          Aap normal user se signed in hain. Admin panel sirf admin ko show hoga.
        </p>
        <Link className="button-secondary mt-6" href="/jobs">
          Browse Jobs
        </Link>
      </div>
    );
  }

  return children;
}
