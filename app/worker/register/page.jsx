"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function WorkerRegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    const payload = {
      fullName: form.fullName.value,
      phone: form.phone.value,
      city: form.city.value,
      service: form.service.value,
      price: form.price.value,
    };

    const res = await fetch("/api/worker/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      alert("Failed to save profile");
      return;
    }

    alert("Profile submitted. Waiting for admin approval.");
    router.push("/worker/dashboard");
  }

  return (
    <section className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold">Worker Profile</h1>
      <p className="text-white/60 mt-1">
        Complete your details (Admin approval required)
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input name="fullName" required placeholder="Full Name"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
        <input name="phone" required placeholder="Phone"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
        <input name="city" required placeholder="City"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
        <input name="service" required placeholder="Service (Plumber, Electrician...)"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
        <input name="price" type="number" required placeholder="Price per job"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10" />

        <button
          disabled={loading}
          className="w-full px-4 py-3 rounded-xl bg-yellow-500 text-gray-900 font-semibold"
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </section>
  );
}
