import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import Conversation from "@/models/Conversation";

export async function GET(req) {
  await dbConnect();

  const token = req.headers.get("authorization")?.split(" ")[1];
  const { userId } = jwt.verify(token, process.env.JWT_SECRET);

  const convos = await Conversation.find({
    $or: [{ userId }, { workerId: userId }],
  })
    .populate("userId", "name email")
    .populate("workerId", "name email")
    .sort({ updatedAt: -1 });

  return NextResponse.json(convos);
}
