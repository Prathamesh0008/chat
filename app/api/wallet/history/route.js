import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import WalletTransaction from "@/models/WalletTransaction";

export async function GET(req) {
  await dbConnect();

  const token = req.headers.get("authorization")?.split(" ")[1];
  const { userId } = jwt.verify(token, process.env.JWT_SECRET);

  const history = await WalletTransaction.find({ userId }).sort({ createdAt: -1 });
  return NextResponse.json(history);
}
