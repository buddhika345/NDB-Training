import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const { email } = body;

  // Demo only
  console.log("Email changed to:", email);

  return NextResponse.json({
    success: true,
    message: "Email updated",
  });
}