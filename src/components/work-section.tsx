import { data } from "@/lib/data";
import { SectionHeader } from "./section-header";

export function WorkSection() {
  return (
    <section id="work" className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="Selected Work · 2019—2025">
        Six chapters from a{" "}
        <em className="italic text-[var(--color-muted)]">three-year</em> career
        in regulated software.
      </SectionHeader>

      <ul className="flex flex-col">
        {data.work.map((w, idx) => (
          <li key={w.n}>
            <a
              href={`#work-${w.n}`}
              className={[
                "group relative grid items-center gap-8 py-9",
                "grid-cols-[60px_1fr_28px] md:grid-cols-[80px_1fr_1.4fr_200px_28px]",
                "border-t border-[var(--color-line)]",
                idx === data.work.length - 1
                  ? "border-b border-[var(--color-line)]"
                  : "",
                "cursor-pointer transition-[transform,padding] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]",
                "hover:pl-6",
              ].join(" ")}
            >
              <span className="font-display text-[44px] text-[var(--color-muted)] transition-colors duration-300 group-hover:text-[var(--color-fg)] md:text-[56px]">
                {w.n}
              </span>

              <span className="font-display text-[28px] leading-[1.05] tracking-[-0.02em] md:text-[44px]">
                {w.title}
              </span>

              <span className="hidden text-[14px] leading-[1.5] text-[var(--color-muted)] md:block">
                {w.summary}
              </span>

              <div className="hidden flex-col items-end gap-1.5 md:flex">
                <span className="font-mono-label text-[var(--color-fg)]">
                  {w.year}
                </span>
                <span className="font-mono-label">{w.client}</span>
              </div>

              <span
                aria-hidden="true"
                className="text-[20px] text-[var(--color-muted)] transition-[transform,color] duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:text-[var(--color-fg)] md:text-[24px]"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
