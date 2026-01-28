import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import Conversation from "@/models/Conversation";

export async function POST(req) {
  try {
    await dbConnect();

    const authHeader = req.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { message: "Authorization header missing" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return NextResponse.json(
        { message: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const { userId } = decoded;

    const { workerId } = await req.json();

    if (!workerId) {
      return NextResponse.json(
        { message: "workerId required" },
        { status: 400 }
      );
    }

    let convo = await Conversation.findOne({ userId, workerId });
    if (!convo) {
      convo = await Conversation.create({ userId, workerId });
    }

    return NextResponse.json(convo);
  } catch (err) {
    console.error("CHAT START ERROR:", err);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
