import prisma from "@/utils/connect";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const { name, email, phone, password } = await req.json();

    if (!name || !email || !phone || !password) {
      return new NextResponse(
        JSON.stringify({ message: "All fields (name, email, phone, password) are required!" }),
        { status: 400 }
      );
    }

    const userModel = prisma.user as any;

    // Check if user already exists with email or phone
    const existingUser = await userModel.findFirst({
      where: {
        OR: [
          { email: email },
          { phone: phone },
        ],
      },
    });

    if (existingUser) {
      if (existingUser.email === email) {
        return new NextResponse(
          JSON.stringify({ message: "A user with this email already exists!" }),
          { status: 409 }
        );
      }
      if (existingUser.phone === phone) {
        return new NextResponse(
          JSON.stringify({ message: "A user with this phone number already exists!" }),
          { status: 409 }
        );
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
      },
    });

    return new NextResponse(
      JSON.stringify({
        message: "User registered successfully!",
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
        },
      }),
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return new NextResponse(
      JSON.stringify({ message: "Internal server error. Please try again later." }),
      { status: 500 }
    );
  }
};
