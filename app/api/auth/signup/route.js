import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { signToken } from "@/lib/auth";

export async function POST(req) {
  await dbConnect();
  const body = await req.json();

  const { name, email, password, role } = body;

  const exists = await User.findOne({ email });
  if (exists) {
    return NextResponse.json(
      { message: "Email already exists" },
      { status: 400 }
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const referralCode = Math.random().toString(36).substring(2, 8);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
    referralCode,
  });

  const token = signToken({
    userId: user._id,
    role: user.role,
  });

  return NextResponse.json({
    token,
    role: user.role,
  });
}
