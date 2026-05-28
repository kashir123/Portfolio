import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { ContactRequestSchema } from "@/lib/schemas";
import { verifyTurnstile } from "@/lib/turnstile";
import { checkRateLimit } from "@/lib/rate-limit";

// Node runtime — Resend SDK + Upstash REST work cleanly here.
export const runtime = "nodejs";
// Don't pre-render — it's an API.
export const dynamic = "force-dynamic";

// ── helpers ───────────────────────────────────────────────────────

function newTraceId(): string {
  return Math.random().toString(36).slice(2, 10);
}

function clientIp(req: NextRequest): string {
  // Vercel forwards real IP in this header; fall back to x-real-ip; then unknown.
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) {
    const first = fwd.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

type LogFields = Record<string, string | number | boolean | undefined>;
function log(level: "info" | "warn" | "error", event: string, fields: LogFields) {
  // Structured JSON to stdout — Vercel ingests automatically.
  // NEVER log message bodies, names, or full emails.
  console.log(JSON.stringify({ level, event, ts: Date.now(), ...fields }));
}

// ── route ─────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const traceId = newTraceId();
  const ip = clientIp(req);
  const start = Date.now();

  // 1. Parse JSON safely.
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    log("warn", "contact.bad_json", { traceId, ip });
    return NextResponse.json(
      { error: "validation", message: "Invalid JSON body" },
      { status: 422 },
    );
  }

  // 2. Validate with Zod.
  const parsed = ContactRequestSchema.safeParse(body);
  if (!parsed.success) {
    log("warn", "contact.validation_failed", {
      traceId,
      ip,
      issues: parsed.error.issues.length,
    });
    return NextResponse.json(
      {
        error: "validation",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }
  const { name, email, message, company, turnstileToken } = parsed.data;

  // 3. Honeypot.
  if (company && company.length > 0) {
    log("info", "contact.honeypot_tripped", { traceId, ip });
    // Return success-shape so bots can't tune their attack on our errors.
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // 4. Turnstile verify (5s timeout enforced inside).
  const tsOk = await verifyTurnstile(turnstileToken, ip);
  if (!tsOk) {
    log("warn", "contact.turnstile_failed", { traceId, ip });
    return NextResponse.json(
      { error: "bot_check_failed" },
      { status: 403 },
    );
  }

  // 5. Rate-limit (after Turnstile so bots don't burn the limit quota).
  const rl = await checkRateLimit(`ip:${ip}`);
  if (!rl.success) {
    const retryAfter = Math.max(1, Math.ceil((rl.reset - Date.now()) / 1000));
    log("warn", "contact.rate_limited", { traceId, ip, retryAfter });
    return NextResponse.json(
      { error: "rate_limited", retryAfter },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfter) },
      },
    );
  }

  // 6. Send via Resend (5s timeout via AbortController on fetch under the hood;
  //    the Resend SDK uses fetch, but doesn't accept a signal — so we use
  //    Promise.race as a belt-and-braces cap).
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  if (!resendKey || !toEmail || !fromEmail) {
    log("error", "contact.resend_misconfigured", { traceId });
    return NextResponse.json(
      { error: "server_error" },
      { status: 500 },
    );
  }

  const resend = new Resend(resendKey);
  try {
    const sendPromise = resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `Portfolio contact — ${name}`,
      text: [
        `From: ${name} <${email}>`,
        `IP: ${ip}`,
        `Trace: ${traceId}`,
        ``,
        message,
      ].join("\n"),
    });

    const timeoutPromise = new Promise<never>((_, rej) =>
      setTimeout(() => rej(new Error("resend_timeout")), 8_000),
    );

    const result = await Promise.race([sendPromise, timeoutPromise]);
    // Resend returns { data, error } — neither throws on API errors.
    if ("error" in result && result.error) {
      log("error", "contact.resend_error", {
        traceId,
        ip,
        // Don't log full error — may contain headers/PII. Just a short code.
        code: result.error.name ?? "unknown",
      });
      return NextResponse.json(
        { error: "mail_delivery_failed" },
        { status: 502 },
      );
    }

    log("info", "contact.delivered", {
      traceId,
      ip,
      ms: Date.now() - start,
    });
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown";
    log("error", "contact.exception", { traceId, ip, msg });
    return NextResponse.json(
      { error: "mail_delivery_failed" },
      { status: 502 },
    );
  }
}

// Reject any other verb.
export async function GET() {
  return NextResponse.json(
    { error: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}
