import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import Message from "@/models/Message";
import Conversation from "@/models/Conversation";

export async function POST(req) {
  await dbConnect();
  const token = req.headers.get("authorization")?.split(" ")[1];
  const { userId, role } = jwt.verify(token, process.env.JWT_SECRET);

  const { conversationId, message } = await req.json();

  const msg = await Message.create({
    conversationId,
    senderId: userId,
    senderRole: role,
    message,
  });

  await Conversation.findByIdAndUpdate(conversationId, {
    lastMessage: message,
  });

  return NextResponse.json(msg);
}
