import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const { name, password } = await req.json();

    const user = await prisma.user.findFirst({
      where: { name, password },
    });

    if (user) {
      // Cookies await karein
      const cookieStore = await cookies();
      
      cookieStore.set("isLoggedIn", "true", {
        httpOnly: true,
        maxAge: 60 * 60 * 24, // 24 hours
        path: "/", // Yeh line sabse zaroori hai!
        sameSite: "lax",
      });

      return NextResponse.json({ success: true, message: "Login Successful!" });
    } else {
      return NextResponse.json({ success: false, message: "Ghalat Name ya Password!" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}