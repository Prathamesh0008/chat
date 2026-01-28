"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    const payload = {
      name: form.name.value,
      email: form.email.value,
      password: form.password.value,
      role,
    };

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      alert(data.message || "Signup failed");
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    if (data.role === "worker") {
      router.push("/worker/register");
    } else {
      router.push("/user/dashboard");
    }
  }

  return (
    <section className="max-w-md mx-auto px-4 py-14">
      <h1 className="text-2xl font-bold">Create Account</h1>
      <p className="text-white/60 mt-1">
        Signup as User or Worker
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          name="name"
          required
          placeholder="Full Name"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
        />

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

        {/* Role selector */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRole("user")}
            className={`flex-1 px-4 py-2 rounded-xl border ${
              role === "user"
                ? "bg-yellow-500 text-gray-900"
                : "border-white/10 bg-white/5"
            }`}
          >
            User
          </button>

          <button
            type="button"
            onClick={() => setRole("worker")}
            className={`flex-1 px-4 py-2 rounded-xl border ${
              role === "worker"
                ? "bg-yellow-500 text-gray-900"
                : "border-white/10 bg-white/5"
            }`}
          >
            Worker
          </button>
        </div>

        <button
          disabled={loading}
          className="w-full px-4 py-3 rounded-xl bg-yellow-500 text-gray-900 font-semibold hover:bg-yellow-400 transition"
        >
          {loading ? "Creating..." : "Signup"}
        </button>
      </form>
    </section>
  );
}
