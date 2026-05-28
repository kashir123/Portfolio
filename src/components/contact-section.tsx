import { data } from "@/lib/data";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  const rows: ReadonlyArray<{ label: string; value: string; href?: string }> = [
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    { label: "Phone", value: data.phone, href: `tel:${data.phone.replace(/\s+/g, "")}` },
    {
      label: "LinkedIn",
      value: data.linkedin,
      href: `https://${data.linkedin}`,
    },
    { label: "GitHub", value: data.github, href: `https://${data.github}` },
  ];

  return (
    <section
      id="contact"
      className="border-t border-[var(--color-line)] px-6 py-32 md:px-16 md:py-40"
    >
      <h2 className="font-display m-0 mb-16 text-[clamp(64px,12vw,200px)] leading-[0.9] tracking-[-0.04em]">
        Let&apos;s{" "}
        <em className="italic text-[var(--color-muted)]">talk.</em>
      </h2>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        {/* Left column — intro + contact rows */}
        <div className="flex flex-col gap-10">
          <p className="m-0 max-w-[40ch] text-[16px] leading-[1.5] text-[var(--color-muted)]">
            Available for backend or full-stack roles. London-based, open to
            hybrid in Manchester. Drop a line — I read everything.
          </p>

          <dl className="m-0">
            {rows.map((row, i) => (
              <div
                key={row.label}
                className={[
                  "grid grid-cols-[100px_1fr] items-center gap-6 py-4",
                  "border-t border-[var(--color-line)]",
                  i === rows.length - 1
                    ? "border-b border-[var(--color-line)]"
                    : "",
                ].join(" ")}
              >
                <dt className="font-mono-label m-0">{row.label}</dt>
                <dd className="m-0">
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        row.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="font-display text-[20px] underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-[var(--color-fg)] md:text-[24px]"
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="font-display text-[20px] md:text-[24px]">
                      {row.value}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column — actual contact form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
