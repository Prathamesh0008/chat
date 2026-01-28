"use client";

import { useEffect, useState } from "react";
import WalletCard from "@/components/WalletCard";

export default function WalletPage() {
  const [history, setHistory] = useState([]);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    fetch("/api/wallet/history", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(setHistory);

    // simple balance fetch
    fetch("/api/auth/me", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => setBalance(data.walletBalance));
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold">My Wallet</h1>

      <div className="mt-6">
        <WalletCard balance={balance} />
      </div>

      <h2 className="mt-10 mb-4 font-semibold">Wallet History</h2>

      <div className="space-y-3">
        {history.map(tx => (
          <div
            key={tx._id}
            className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between"
          >
            <div>
              <div className="font-medium">{tx.reason}</div>
              <div className="text-xs text-white/60">
                {new Date(tx.createdAt).toLocaleString()}
              </div>
            </div>

            <div
              className={`font-bold ${
                tx.type === "credit" ? "text-green-400" : "text-red-400"
              }`}
            >
              {tx.type === "credit" ? "+" : "-"}₹{tx.amount}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
