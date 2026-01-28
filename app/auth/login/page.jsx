"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    const payload = {
      email: form.email.value,
      password: form.password.value,
    };

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      alert(data.message || "Login failed");
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    if (data.role === "admin") {
      router.push("/admin/dashboard");
    } else if (data.role === "worker") {
      router.push("/worker/dashboard");
    } else {
      router.push("/user/dashboard");
    }
  }

  return (
    <section className="max-w-md mx-auto px-4 py-14">
      <h1 className="text-2xl font-bold">Login</h1>
      <p className="text-white/60 mt-1">
        Access your dashboard
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
        />

        <input
          name="password"
          type="password"
          required
          placeholder="Password"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
        />

        <button
          disabled={loading}
          className="w-full px-4 py-3 rounded-xl bg-yellow-500 text-gray-900 font-semibold hover:bg-yellow-400 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </section>
  );
}
