import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import WorkerProfile from "@/models/WorkerProfile";

export async function GET() {
  await dbConnect();

  const now = new Date();

  const workers = await WorkerProfile.find({ status: "active" })
    .sort({
      paidRankingUntil: -1, // paid workers first
      createdAt: -1,
    });

  // optional cleanup: expired ranking
  await WorkerProfile.updateMany(
    { paidRankingUntil: { $lt: now } },
    { $set: { paidRankingUntil: null } }
  );

  return NextResponse.json(workers);
}
