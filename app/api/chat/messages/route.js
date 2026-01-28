import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Message from "@/models/Message";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const conversationId = searchParams.get("conversationId");

  const msgs = await Message.find({ conversationId }).sort({ createdAt: 1 });
  return NextResponse.json(msgs);
}
