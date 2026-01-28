import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import { debitWallet } from "@/lib/wallet";

export async function POST(req) {
  await dbConnect();

  const token = req.headers.get("authorization")?.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET);

  const { userId, amount, reason } = await req.json();

  await debitWallet({ userId, amount, reason });

  return NextResponse.json({ success: true });
}
