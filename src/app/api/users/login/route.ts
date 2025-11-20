import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { email, password } = reqBody;

    // check if user exists

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ error: "User Doesn't exist", status: 400 });
    }

    // verify password

    const validatePassword = await bcrypt.compare(password, user.password);

    if (!validatePassword) {
      return NextResponse.json({ error: "Invalid password", status: 400 });
    }

    // generate token for verified user

    const payload = {
      id: user._id,
      username: user.username,
      email: user.email,
    };

    const token = await jwt.sign(payload, process.env.TOKEN_SECRET!, {
      expiresIn: "1d",
    });
    const response = NextResponse.json({
      success: true,
      message: "Login successful",
    });
    // set cookies
    response.cookies.set("token", token, { httpOnly: true });

    return response;
  } catch (error: any) {
    console.error("Something went wrong!", error);
    return NextResponse.json({ error: error.message, status: false });
  }
}
