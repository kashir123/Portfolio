import { data } from "@/lib/data";
import { SectionHeader } from "./section-header";

export function ProcessSection() {
  return (
    <section id="process" className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="Process · 03">
        Four steps.{" "}
        <em className="italic text-[var(--color-muted)]">No ceremony.</em>
      </SectionHeader>

      <ol className="grid grid-cols-1 border-l border-t border-[var(--color-line)] md:grid-cols-4">
        {data.process.map((p) => (
          <li
            key={p.n}
            className="flex min-h-[240px] flex-col gap-4 border-b border-r border-[var(--color-line)] p-8 md:p-9"
          >
            <span className="font-display text-[64px] leading-[0.9] text-[var(--color-muted)] md:text-[80px]">
              {p.n}
            </span>
            <h4 className="m-0 text-[16px] font-medium md:text-[18px]">
              {p.title}
            </h4>
            <p className="m-0 text-[13px] leading-[1.5] text-[var(--color-muted)]">
              {p.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
