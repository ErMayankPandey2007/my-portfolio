export function POST() {
  return Response.json(
    { error: "Direct delivery is unavailable. Use the WhatsApp or email option in the contact form." },
    { status: 503 }
  );
}
