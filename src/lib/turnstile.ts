const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type TurnstileResponse = {
  success: boolean;
  // eslint-disable-next-line @typescript-eslint/naming-convention
  "error-codes"?: string[];
  challenge_ts?: string;
  hostname?: string;
};

/**
 * Verify a Turnstile token with Cloudflare. Strict 5-second timeout.
 * Returns `false` for any failure mode: bad token, network error, timeout,
 * missing secret. Caller treats `false` as "human check failed" — 403.
 */
export async function verifyTurnstile(
  token: string,
  remoteIp?: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error(
        JSON.stringify({
          level: "error",
          event: "turnstile_secret_missing",
          msg: "TURNSTILE_SECRET_KEY not set in production",
        }),
      );
      return false;
    }
    // Dev: pass through with a loud log.
    console.warn("[turnstile] secret missing — accepting in dev");
    return true;
  }

  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (remoteIp) body.set("remoteip", remoteIp);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5_000);

  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body,
      signal: controller.signal,
    });
    if (!res.ok) return false;
    const json = (await res.json()) as TurnstileResponse;
    return json.success === true;
  } catch {
    // Network error, abort, or JSON failure → treat as failed verify.
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}
