import bcrypt from "bcryptjs";
import pool from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();

  const { name, email, password } = body;

  const existing = await pool.query(
    "SELECT id FROM users WHERE email=$1",
    [email]
  );

  if (existing.rows.length > 0) {
    return Response.json(
      { message: "User already exists" },
      { status: 400 }
    );
  }

  const hashedPassword = await bcrypt.hash(
    password,
    10
  );

  const result = await pool.query(
    `
    INSERT INTO users
    (name,email,password)
    VALUES ($1,$2,$3)
    RETURNING id
    `,
    [
      name,
      email,
      hashedPassword
    ]
  );

  return Response.json({
    success: true,
    userId: result.rows[0].id
  });
}