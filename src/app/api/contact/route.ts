import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

type ValidMessage = {
  name: string;
  email: string;
  message: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildTextBody(payload: ValidMessage) {
  return [
    "New portfolio message",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");
}

function buildHtmlBody(payload: ValidMessage) {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, "<br />");
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin-bottom: 8px;">New portfolio message</h2>
      <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
      <p style="margin: 0 0 16px;"><strong>Email:</strong> ${safeEmail}</p>
      <p style="margin: 0;"><strong>Message:</strong></p>
      <p style="margin-top: 8px;">${safeMessage}</p>
    </div>
  `;
}

async function sendWithResend(payload: ValidMessage) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return false;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Portfolio inquiry from ${payload.name}`,
      reply_to: payload.email,
      text: buildTextBody(payload),
      html: buildHtmlBody(payload),
    }),
  });

  if (!response.ok) {
    const providerError = await response.text();
    console.error("Resend delivery failed", providerError);
    return false;
  }

  return true;
}

async function sendWithPostmark(payload: ValidMessage) {
  const token = process.env.POSTMARK_SERVER_TOKEN;
  const from = process.env.POSTMARK_FROM_EMAIL;
  const to = process.env.POSTMARK_TO_EMAIL;

  if (!token || !from || !to) {
    return false;
  }

  const response = await fetch("https://api.postmarkapp.com/email", {
    method: "POST",
    headers: {
      "X-Postmark-Server-Token": token,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      From: from,
      To: to,
      Subject: `Portfolio inquiry from ${payload.name}`,
      ReplyTo: payload.email,
      TextBody: buildTextBody(payload),
      HtmlBody: buildHtmlBody(payload),
      MessageStream: process.env.POSTMARK_MESSAGE_STREAM ?? "outbound",
    }),
  });

  if (!response.ok) {
    const providerError = await response.text();
    console.error("Postmark delivery failed", providerError);
    return false;
  }

  return true;
}

async function dispatchMessage(payload: ValidMessage) {
  const provider = process.env.EMAIL_PROVIDER?.toLowerCase();

  if (provider === "resend") {
    return sendWithResend(payload);
  }

  if (provider === "postmark") {
    return sendWithPostmark(payload);
  }

  const sentByResend = await sendWithResend(payload);
  if (sentByResend) {
    return true;
  }

  const sentByPostmark = await sendWithPostmark(payload);
  if (sentByPostmark) {
    return true;
  }

  return false;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const name = payload.name?.trim() ?? "";
    const email = payload.email?.trim() ?? "";
    const message = payload.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    if (message.length < 20) {
      return NextResponse.json(
        { message: "Please share more context so I can respond usefully." },
        { status: 400 },
      );
    }

    const validMessage: ValidMessage = { name, email, message };
    const wasDelivered = await dispatchMessage(validMessage);

    if (!wasDelivered) {
      console.info("No email provider configured. Message logged locally.", {
        ...validMessage,
        receivedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({ message: "Message received." }, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Unable to process your request right now." },
      { status: 500 },
    );
  }
}
