"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export default function Navbar() {
  const router = useRouter();
  const { isAdmin, isReady, signOut, user } = useAuth();

  async function handleSignOut() {
    await signOut();
    router.push("/");
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-semibold text-slate-950">
          HireStack
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-2 text-sm font-medium">
          <Link className="nav-link" href="/jobs">
            Jobs
          </Link>
          {isReady && isAdmin ? (
            <Link className="nav-link" href="/admin">
              Admin
            </Link>
          ) : null}
          {isReady && user ? (
            <>
              <span className="hidden text-slate-500 sm:inline">
                {user.name} ({user.role})
              </span>
              <button className="nav-link" onClick={handleSignOut} type="button">
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link className="nav-link" href="/signin">
                Sign In
              </Link>
              <Link className="button-primary min-h-9 px-3" href="/signup">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
