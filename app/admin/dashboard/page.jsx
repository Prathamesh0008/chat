"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    fetch("/api/admin/workers").then(res => res.json()).then(setWorkers);
  }, []);

  async function approve(id) {
    await fetch("/api/admin/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setWorkers(w =>
      w.map(x => x._id === id ? { ...x, status: "active" } : x)
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="mt-6 space-y-4">
        {workers.map(w => (
          <div key={w._id}
            className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between">
            <div>
              <div className="font-semibold">{w.fullName}</div>
              <div className="text-sm text-white/60">{w.service}</div>
            </div>

            {w.status === "pending" && (
              <button
                onClick={() => approve(w._id)}
                className="px-4 py-2 bg-green-500 text-black rounded-lg"
              >
                Approve
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
