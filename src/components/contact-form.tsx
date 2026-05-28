"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { ContactFormSchema, type ContactFormInput } from "@/lib/schemas";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isDirty },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", message: "", company: "" },
  });

  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const onSubmit = async (values: ContactFormInput) => {
    if (!turnstileToken) {
      setStatus({
        kind: "error",
        message: "Please complete the human-check above.",
      });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken }),
      });

      if (res.status === 200) {
        setStatus({ kind: "success" });
        reset();
        setTurnstileToken(null);
        return;
      }

      const body = (await res.json().catch(() => null)) as
        | { error?: string; retryAfter?: number }
        | null;

      const msg =
        res.status === 429
          ? "Too many requests — please try again in a few minutes."
          : res.status === 403
          ? "Couldn't verify the human-check. Please try again."
          : res.status === 422
          ? "Some fields look off. Double-check and resend."
          : body?.error ?? "Something went wrong. Please email me directly.";

      setStatus({ kind: "error", message: msg });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error. Please email me directly.",
      });
    }
  };

  if (status.kind === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[var(--color-line)] bg-[var(--color-bg-2)] p-9"
      >
        <h3 className="font-display m-0 text-[28px] leading-[1.1]">
          Sent. <em className="italic text-[var(--color-muted)]">Thank you.</em>
        </h3>
        <p className="mt-3 text-[14px] text-[var(--color-muted)]">
          I&apos;ll reply within a couple of working days.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-describedby={status.kind === "error" ? "form-error" : undefined}
      className="flex flex-col gap-5"
    >
      {/* Honeypot — visually hidden, off-screen, tab-skipped. Real users
          can't see it; bots that scrape & fill all inputs trip it. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        <label>
          Company (do not fill)
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("company")}
          />
        </label>
      </div>

      <Field
        label="Name"
        error={errors.name?.message}
        input={
          <input
            type="text"
            autoComplete="name"
            {...register("name")}
            aria-invalid={!!errors.name}
            className="w-full border-b border-[var(--color-line)] bg-transparent py-3 text-[16px] outline-none transition-colors focus:border-[var(--color-fg)]"
          />
        }
      />

      <Field
        label="Email"
        error={errors.email?.message}
        input={
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            {...register("email")}
            aria-invalid={!!errors.email}
            className="w-full border-b border-[var(--color-line)] bg-transparent py-3 text-[16px] outline-none transition-colors focus:border-[var(--color-fg)]"
          />
        }
      />

      <Field
        label="Message"
        error={errors.message?.message}
        input={
          <textarea
            rows={5}
            {...register("message")}
            aria-invalid={!!errors.message}
            className="w-full resize-y border-b border-[var(--color-line)] bg-transparent py-3 text-[16px] outline-none transition-colors focus:border-[var(--color-fg)]"
          />
        }
      />

      {SITE_KEY ? (
        <div className="pt-2">
          <Turnstile
            siteKey={SITE_KEY}
            options={{ theme: "dark", size: "flexible" }}
            onSuccess={setTurnstileToken}
            onExpire={() => setTurnstileToken(null)}
            onError={() => setTurnstileToken(null)}
          />
        </div>
      ) : (
        <p className="font-mono-label text-[var(--color-muted)]">
          NEXT_PUBLIC_TURNSTILE_SITE_KEY not set — bot check disabled in dev.
        </p>
      )}

      <button
        type="submit"
        disabled={
          status.kind === "submitting" || !isValid || !isDirty
        }
        className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--color-fg)] px-5 py-3 text-[12px] tracking-[0.08em] uppercase text-[var(--color-bg)] transition-opacity disabled:opacity-40"
      >
        {status.kind === "submitting" ? "Sending…" : "Send message"}
        <span aria-hidden="true">→</span>
      </button>

      {status.kind === "error" && (
        <p
          id="form-error"
          role="alert"
          className="text-[13px] text-[var(--color-muted)]"
        >
          {status.message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  input,
  error,
}: {
  label: string;
  input: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono-label">{label}</span>
      {input}
      {error ? (
        <span role="alert" className="text-[12px] text-[var(--color-muted)]">
          {error}
        </span>
      ) : null}
    </label>
  );
}
