"use client";

export default function WalletCard({ balance }) {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-500 text-gray-900">
      <div className="text-sm font-medium">Wallet Balance</div>
      <div className="text-3xl font-black mt-2">₹{balance}</div>
    </div>
  );
}
