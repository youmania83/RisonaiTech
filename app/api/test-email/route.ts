import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Diagnostic email delivery is intentionally not exposed as a public endpoint.
export function GET() {
  return NextResponse.json({ error: "Not found." }, { status: 404 });
}
