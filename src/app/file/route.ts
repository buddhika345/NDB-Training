export async function POST(
  request: Request
) {
  const body =
    await request.json();

  return Response.json({
    success: true,
    message:
      "File endpoint reached",
    received: body,
  });
}