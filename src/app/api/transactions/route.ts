import pool from "@/lib/db";

export async function GET() {
  const result =
    await pool.query(`
      SELECT *
      FROM transactions
      ORDER BY created_at DESC
    `);

  return Response.json(
    result.rows
  );
}