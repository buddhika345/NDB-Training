import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { generateToken } from "@/lib/auth";
import { cookies } from "next/headers";
console.log("LOGIN ROUTE LOADED");
export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      email,
      password,
    } = body;

    const result =
      await pool.query(
        `
        SELECT *
        FROM users
        WHERE email = $1
        `,
        [email]
      );

    if (
      result.rows.length === 0
    ) {
      return Response.json(
        {
          message:
            "Invalid credentials",
        },
        {
          status: 401,
        }
      );
    }

    const user =
      result.rows[0];

    const valid =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!valid) {
      return Response.json(
        {
          message:
            "Invalid credentials",
        },
        {
          status: 401,
        }
      );
    }

    const token =
      generateToken(
        user.id.toString(),
        user.email
      );

    const cookieStore =
      await cookies();

    cookieStore.set(
      "token",
      token,
      {
        httpOnly: true,
        secure:
          process.env.NODE_ENV ===
          "production",
        sameSite: "lax",
        path: "/",
        maxAge:
          60 * 60 * 24,
      }
    );

    return Response.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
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