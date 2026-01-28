import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import WorkerProfile from "@/models/WorkerProfile";

function getUserId(req) {
  const token = req.headers.get("authorization")?.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  return decoded.userId;
}

export async function POST(req) {
  await dbConnect();
  const userId = getUserId(req);
  const data = await req.json();

  const profile = await WorkerProfile.findOneAndUpdate(
    { userId },
    { ...data, userId },
    { upsert: true, new: true }
  );

  return NextResponse.json(profile);
}

export async function GET(req) {
  await dbConnect();
  const userId = getUserId(req);

  const profile = await WorkerProfile.findOne({ userId });
  return NextResponse.json(profile);
}
