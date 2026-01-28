"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { socket } from "@/lib/socket";

function getUserIdFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.userId;
  } catch {
    return null;
  }
}

export default function ChatRoom() {
  const { id } = useParams();
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");
  const [myId, setMyId] = useState(null);

  useEffect(() => {
    const myUserId = getUserIdFromToken();
    setMyId(myUserId);

    let mounted = true;

    // Load messages from DB
    fetch(`/api/chat/messages?conversationId=${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (mounted) setMsgs(data || []);
      });

    const token = localStorage.getItem("token");
    if (!token) return;

    socket.auth = { token };
    if (!socket.connected) socket.connect();

    socket.emit("join-room", id);

    const onNewMessage = (msg) => {
      setMsgs((prev) => {
        if (prev.some((m) => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
    };

    socket.off("new-message");
    socket.on("new-message", onNewMessage);

    return () => {
      mounted = false;
      socket.off("new-message", onNewMessage);
      socket.disconnect();
    };
  }, [id]);

  function send() {
    if (!text.trim()) return;

    socket.emit("send-message", {
      conversationId: id,
      message: text.trim(),
    });

    setText("");
  }

  return (
    <section className="max-w-xl mx-auto p-4">
      <div className="space-y-2 mb-4">
        {msgs.map((m) => {
          const isMine = m.senderId === myId;

          return (
            <div
              key={m._id}
              className={`p-3 rounded-xl max-w-[80%] ${
                isMine
                  ? "bg-yellow-500 text-black ml-auto"
                  : "bg-white/10 mr-auto"
              }`}
            >
              {m.message}
            </div>
          );
        })}
      </div>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10"
        />
        <button
          onClick={send}
          className="px-4 py-2 rounded-xl bg-yellow-500 text-black font-semibold"
        >
          Send
        </button>
      </div>
    </section>
  );
}
