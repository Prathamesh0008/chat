import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import WorkerProfile from "@/models/WorkerProfile";
import { debitWallet } from "@/lib/wallet";

const PRICE = 199; // ₹199 example
const DAYS = 7;    // ranking duration

export async function POST(req) {
  await dbConnect();

  const token = req.headers.get("authorization")?.split(" ")[1];
  const { userId } = jwt.verify(token, process.env.JWT_SECRET);

  // debit wallet
  await debitWallet({
    userId,
    amount: PRICE,
    reason: "paid-ranking",
  });

  const until = new Date();
  until.setDate(until.getDate() + DAYS);

  await WorkerProfile.findOneAndUpdate(
    { userId },
    { paidRankingUntil: until }
  );

  return NextResponse.json({
    success: true,
    paidUntil: until,
  });
}
