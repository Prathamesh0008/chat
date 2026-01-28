"use client";

import { useEffect, useState } from "react";

export default function WorkerDashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/worker/profile", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(setProfile);
  }, []);

  async function buyRanking() {
    setLoading(true);
    const res = await fetch("/api/worker/paid-ranking", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    setLoading(false);

    if (!res.ok) {
      alert("Insufficient wallet balance");
      return;
    }

    alert("Paid ranking activated!");
    window.location.reload();
  }

  if (!profile) return <p className="p-6">Loading...</p>;

  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold">Worker Dashboard</h1>

      <div className="mt-6 p-6 rounded-xl bg-white/5 border border-white/10">
        <div><b>Name:</b> {profile.fullName}</div>
        <div><b>Status:</b> {profile.status}</div>

        {profile.paidRankingUntil && (
          <div className="text-green-400 mt-2">
            Paid Ranking Active till{" "}
            {new Date(profile.paidRankingUntil).toLocaleDateString()}
          </div>
        )}

        <button
          onClick={buyRanking}
          disabled={loading || profile.status !== "active"}
          className="mt-4 px-5 py-2 rounded-xl bg-yellow-500 text-gray-900 font-semibold"
        >
          {loading ? "Processing..." : "Buy Paid Ranking (₹199 / 7 days)"}
        </button>
      </div>
    </section>
  );
}
