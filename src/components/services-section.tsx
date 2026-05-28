import { data } from "@/lib/data";
import { SectionHeader } from "./section-header";

export function ServicesSection() {
  return (
    <section id="services" className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="Services · 02">
        Four ways I&apos;m{" "}
        <em className="italic text-[var(--color-muted)]">useful.</em>
      </SectionHeader>

      <div
        className="grid grid-cols-1 gap-px border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-2"
      >
        {data.services.map((s) => (
          <div
            key={s.n}
            className="flex min-h-[240px] flex-col justify-between bg-[var(--color-bg)] p-8 transition-colors duration-300 hover:bg-[var(--color-bg-2)] md:p-12"
          >
            <span className="font-mono-label">{s.n}</span>
            <div>
              <h3 className="font-display mb-4 m-0 text-[28px] leading-[1.05] md:text-[40px]">
                {s.title}
              </h3>
              <p className="m-0 max-w-[40ch] text-[14px] text-[var(--color-muted)]">
                {s.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
