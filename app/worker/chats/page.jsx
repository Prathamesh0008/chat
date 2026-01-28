"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function UserChats() {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    fetch("/api/chat/conversations", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then(r => r.json()).then(setChats);
  }, []);

  return (
    <section className="max-w-xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">My Chats</h1>
      {chats.map((c) => {
  const user = c.userId; // 👈 actual user
  return (
    <Link
      key={c._id}
      href={`/worker/chats/${c._id}`}
      className="block p-4 mb-2 rounded-xl bg-white/5 border border-white/10"
    >
      <div className="font-semibold">
        👤 {user?.name || "User"}
      </div>
      <div className="text-sm text-white/60">
        {c.lastMessage || "New chat"}
      </div>
    </Link>
  );
})}

    </section>
  );
}
