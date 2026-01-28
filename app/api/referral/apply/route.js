import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { creditWallet } from "@/lib/wallet";

const BONUS = 50; // ₹50 referral bonus

export async function POST(req) {
  await dbConnect();

  const token = req.headers.get("authorization")?.split(" ")[1];
  const { userId } = jwt.verify(token, process.env.JWT_SECRET);

  const { referralCode } = await req.json();

  const referrer = await User.findOne({ referralCode });
  if (!referrer) {
    return NextResponse.json(
      { message: "Invalid referral code" },
      { status: 400 }
    );
  }

  await creditWallet({
    userId: referrer._id,
    amount: BONUS,
    reason: "referral-bonus",
  });

  return NextResponse.json({ success: true });
}
