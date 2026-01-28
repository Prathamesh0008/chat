"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function UserDashboard() {
  const [workers, setWorkers] = useState([]);
  const [code, setCode] = useState("");

  useEffect(() => {
    fetch("/api/workers/list")
      .then(res => res.json())
      .then(setWorkers);
  }, []);

  async function applyReferral() {
    const res = await fetch("/api/referral/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ referralCode: code }),
    });

    if (!res.ok) {
      alert("Invalid referral code");
      return;
    }

    alert("Referral applied! Bonus added.");
    setCode("");
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>

      {/* 🔹 Referral */}
      <div className="p-5 rounded-xl bg-white/5 border border-white/10 mb-10">
        <h2 className="font-semibold mb-2">Apply Referral Code</h2>
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter referral code"
            className="flex-1 px-4 py-2 rounded-xl bg-white/5 border border-white/10"
          />
          <button
            onClick={applyReferral}
            className="px-4 py-2 rounded-xl bg-yellow-500 text-black font-semibold"
          >
            Apply
          </button>
        </div>
      </div>

      {/* 🔹 Workers List */}
      <h2 className="text-xl font-semibold mb-4">Available Workers</h2>

      {workers.length === 0 && (
        <p className="text-white/60">No workers available yet.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {workers.map((w) => (
          <div
            key={w._id}
            className="p-5 rounded-xl bg-white/5 border border-white/10"
          >
            <div className="font-semibold text-lg">{w.fullName}</div>
            <div className="text-sm text-white/60">{w.service}</div>
            <div className="text-sm mt-1">📍 {w.city}</div>
            <div className="text-sm mt-1">💰 ₹{w.price}</div>

            {w.paidRankingUntil && (
              <div className="text-xs text-green-400 mt-1">
                ⭐ Featured Worker
              </div>
            )}

            <button
  onClick={async () => {
    const res = await fetch("/api/chat/start", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ workerId: w.userId }),
    });

    const convo = await res.json();
    window.location.href = `/user/chats/${convo._id}`;
  }}
  className="w-full mt-4 px-4 py-2 rounded-xl bg-yellow-500 text-black font-semibold"
>
  Chat
</button>

          </div>
        ))}
      </div>
    </section>
  );
}
