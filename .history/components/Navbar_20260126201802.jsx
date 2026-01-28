"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [role, setRole] = useState(null);

  useEffect(() => {
    // Simple client-side role read (later we’ll secure with auth middleware)
    const r = localStorage.getItem("role");
    setRole(r);
  }, []);

  const navLinkClass = (href) =>
    `px-3 py-2 rounded-lg text-sm transition ${
      pathname === href
        ? "bg-white/10 text-white"
        : "text-white/70 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-gray-950/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center font-black text-gray-900">
            HS
          </div>
          <div className="leading-tight">
            <div className="font-semibold">Home Service</div>
            <div className="text-xs text-white/60 -mt-0.5">
              Platform
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <Link className={navLinkClass("/")} href="/">
            Home
          </Link>

          {!role && (
            <>
              <Link className={navLinkClass("/auth/login")} href="/auth/login">
                Login
              </Link>
              <Link className={navLinkClass("/auth/signup")} href="/auth/signup">
                Signup
              </Link>
            </>
          )}

          {role === "user" && (
            <Link className={navLinkClass("/user/dashboard")} href="/user/dashboard">
              User Dashboard
            </Link>
          )}

          {role === "worker" && (
            <>
              <Link className={navLinkClass("/worker/register")} href="/worker/register">
                Worker Profile
              </Link>
              <Link className={navLinkClass("/worker/dashboard")} href="/worker/dashboard">
                Worker Dashboard
              </Link>
            </>
          )}

          {role === "admin" && (
            <Link className={navLinkClass("/admin/dashboard")} href="/admin/dashboard">
              Admin Dashboard
            </Link>
          )}

          {role && (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("role");
                setRole(null);
                window.location.href = "/";
              }}
              className="ml-2 px-3 py-2 rounded-lg text-sm bg-white/10 hover:bg-white/15 transition"
            >
              Logout
            </button>
          )}
        </nav>

        {/* Mobile quick */}
        <div className="md:hidden">
          <Link
            href={role ? "/" : "/auth/login"}
            className="px-3 py-2 rounded-lg text-sm bg-white/10 hover:bg-white/15 transition"
          >
            {role ? "Menu" : "Login"}
          </Link>
        </div>
      </div>
    </header>
  );
}
