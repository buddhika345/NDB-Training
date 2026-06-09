export async function GET() {
  return Response.json({
    secret: process.env.JWT_SECRET,
  });
}