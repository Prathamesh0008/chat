import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import WorkerProfile from "@/models/WorkerProfile";

export async function POST(req) {
  await dbConnect();
  const { id } = await req.json();

  await WorkerProfile.findByIdAndUpdate(id, { status: "active" });
  return NextResponse.json({ success: true });
}
