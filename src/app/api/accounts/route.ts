import pool from "@/lib/db";

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT *
      FROM accounts
      ORDER BY id DESC
    `);

    return Response.json(result.rows);
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        message: "Failed to fetch accounts",
      },
      {
        status: 500,
      }
    );
  }
}