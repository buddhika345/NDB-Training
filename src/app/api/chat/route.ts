import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import { askAgent } from "@/lib/ai";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return Response.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = verifyToken(token);

    if (!user) {
      return Response.json(
        { message: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { message } = body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return Response.json(
        { message: "Message is required" },
        { status: 400 }
      );
    }

    const result = await askAgent(message);

    return Response.json({
      success: true,
      response: result.answer,
    });

  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}