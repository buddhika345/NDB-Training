import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const authHeader =
    req.headers.get("authorization");

  if (!authHeader) {
    return NextResponse.json(
      { error: "No token provided" },
      { status: 401 }
    );
  }

  const token = authHeader.replace(
    "Bearer ",
    ""
  );

  const user = verifyToken(token);

  if (!user) {
    return NextResponse.json(
      { error: "Invalid token" },
      { status: 401 }
    );
  }

  // User authenticated
  return NextResponse.json({
    success: true,
    message: "Access granted",
    user,
  });
}