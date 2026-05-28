import { data } from "@/lib/data";
import { SectionHeader } from "./section-header";

export function Testimonials() {
  return (
    <section className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="Testimonials · 06">
        Words from people I&apos;ve{" "}
        <em className="italic text-[var(--color-muted)]">worked with.</em>
      </SectionHeader>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {data.testimonials.map((t, i) => (
          <figure
            key={i}
            className="flex min-h-[280px] flex-col justify-between gap-6 border border-dashed border-[var(--color-line)] bg-[var(--color-bg-2)] p-9"
          >
            {t.placeholder && (
              <span className="inline-block self-start border border-[var(--color-line)] px-2 py-1 font-[var(--font-mono),monospace] text-[10px] tracking-[0.12em] text-[var(--color-muted)]">
                — Placeholder
              </span>
            )}
            <blockquote>
              <p className="font-display m-0 text-[20px] leading-[1.35] text-[var(--color-muted)] md:text-[22px]">
                &ldquo;{t.quote}&rdquo;
              </p>
            </blockquote>
            <figcaption className="not-italic">
              <div className="text-[14px]">{t.author}</div>
              <div className="text-[12px] text-[var(--color-muted)]">
                {t.role}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
