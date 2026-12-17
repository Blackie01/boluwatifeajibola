import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_SOURCES = new Set([
  "RICA Platform",
  "RICA Ideas Forum",
  "The RICA Notebook",
]);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const rawEmail =
    typeof body === "object" && body !== null && "email" in body
      ? String((body as { email?: unknown }).email ?? "")
      : "";
  const rawSource =
    typeof body === "object" && body !== null && "source" in body
      ? String((body as { source?: unknown }).source ?? "")
      : "";

  const email = rawEmail.trim().toLowerCase();
  const source = ALLOWED_SOURCES.has(rawSource) ? rawSource : "RICA Platform";

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.error("GOOGLE_SHEETS_WEBHOOK_URL is not configured.");
    return NextResponse.json(
      { error: "Subscription service is not configured yet." },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        email,
        source,
        submittedAt: new Date().toISOString(),
        ...(process.env.GOOGLE_SHEETS_WEBHOOK_SECRET
          ? { secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET }
          : {}),
      }),
    });

    const text = await response.text();
    let parsed: { ok?: boolean; alreadySubscribed?: boolean; error?: string } = {};
    try {
      parsed = JSON.parse(text);
    } catch {
      // Apps Script returns HTML on authorization/deployment errors
      console.error("Unexpected non-JSON response from Google Sheets webhook:", text.slice(0, 300));
      return NextResponse.json(
        { error: "Could not save your email right now. Please try again shortly." },
        { status: 502 },
      );
    }

    if (!response.ok || parsed.ok === false) {
      return NextResponse.json(
        { error: parsed.error || "Could not save your email. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      alreadySubscribed: Boolean(parsed.alreadySubscribed),
    });
  } catch (err) {
    console.error("Google Sheets webhook request failed:", err);
    return NextResponse.json(
      { error: "Unable to submit right now. Please try again shortly." },
      { status: 502 },
    );
  }
}
