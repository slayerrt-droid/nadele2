import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
  source?: string;
};

const getWebhookUrl = () =>
  process.env.MAKE_WEBHOOK_URL ?? process.env["make URL"];

export async function POST(request: Request) {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "Webhook URL is not configured." },
      { status: 500 }
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!payload.name || !payload.email || !payload.message) {
    return NextResponse.json(
      { error: "name, email, message are required." },
      { status: 400 }
    );
  }

  try {
    const makeResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
        source: payload.source ?? "runpro_landing_page",
        receivedAt: new Date().toISOString(),
      }),
    });

    if (!makeResponse.ok) {
      return NextResponse.json(
        { error: "Failed to forward message to webhook." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected webhook forwarding error." },
      { status: 500 }
    );
  }
}
