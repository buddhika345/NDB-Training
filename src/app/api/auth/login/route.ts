import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { generateToken } from "@/lib/auth";

export async function POST(
  request: Request
) {
  const body = await request.json();

  const {
    email,
    password
  } = body;

  const result =
    await pool.query(
      `
      SELECT *
      FROM users
      WHERE email=$1
      `,
      [email]
    );

  if (
    result.rows.length === 0
  ) {
    return Response.json(
      {
        message:
          "Invalid credentials"
      },
      {
        status: 401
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
          "Invalid credentials"
      },
      {
        status: 401
      }
    );
  }

  const token =
    generateToken(
      user.id.toString(),
      user.email
    );

  return Response.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
}