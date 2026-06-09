import { verifyToken } from "@/lib/auth";
import { askAgent } from "@/lib/ai";

export async function POST(
  request: Request
) {
  try {
    const authHeader =
      request.headers.get(
        "authorization"
      );

    if (
      !authHeader ||
      !authHeader.startsWith(
        "Bearer "
      )
    ) {
      return Response.json(
        {
          message:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const token =
      authHeader.replace(
        "Bearer ",
        ""
      );

    const user =
      verifyToken(token);

    if (!user) {
      return Response.json(
        {
          message:
            "Invalid token",
        },
        {
          status: 401,
        }
      );
    }

    const body =
      await request.json();

    const {
      message,
    } = body;

    const result =
      await askAgent(
        message
      );

    return Response.json({
      success: true,
      response:
        result.answer,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        message:
          "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}