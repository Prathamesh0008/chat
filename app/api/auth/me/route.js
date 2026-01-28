import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export async function GET(req) {
  await dbConnect();

  const token = req.headers.get("authorization")?.split(" ")[1];
  const { userId } = jwt.verify(token, process.env.JWT_SECRET);

  const user = await User.findById(userId).select("-password");
  return NextResponse.json(user);
}
