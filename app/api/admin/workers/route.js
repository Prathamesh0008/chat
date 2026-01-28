import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import WorkerProfile from "@/models/WorkerProfile";

export async function GET() {
  await dbConnect();
  const workers = await WorkerProfile.find();
  return NextResponse.json(workers);
}
