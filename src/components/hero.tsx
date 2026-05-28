import { data } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative grid min-h-[720px] grid-rows-[auto_1fr_auto] gap-12 px-6 pt-24 pb-20 md:px-16 md:pt-28"
    >
      {/* Top metadata row */}
      <header className="flex items-start justify-between">
        <p className="font-display text-[13px] text-[var(--color-muted)] md:text-[14px]">
          Portfolio
          <br />
          <span className="text-[var(--color-fg)]">2020 — Present</span>
        </p>

        <p className="font-mono-label hidden md:block">London 51.5074° N</p>

        <p className="font-display text-right text-[13px] text-[var(--color-muted)] md:text-[14px]">
          Backend / Full-stack
          <br />
          <span className="text-[var(--color-fg)]">
            Java · Spring Boot · React
          </span>
        </p>
      </header>

      {/* Display name */}
      <div className="flex items-center">
        <h1 className="font-display m-0 text-[clamp(80px,16vw,240px)] leading-[0.88] tracking-[-0.045em]">
          Kashir
          <br />
          Waseem
          <span className="italic text-[var(--color-muted)]">,</span>
          <br />
          <span className="italic text-[var(--color-muted)]">engineer.</span>
        </h1>
      </div>

      {/* Bottom: intro + two stats */}
      <div className="grid items-end gap-12 md:grid-cols-[2fr_1fr_1fr]">
        <p className="m-0 max-w-[44ch] text-[17px] leading-[1.5] md:text-[18px]">
          {data.intro}
        </p>

        {data.metrics.slice(0, 2).map((m) => (
          <div key={m.k} className="flex flex-col gap-1.5">
            <span className="font-display text-[44px] leading-none tracking-[-0.02em] md:text-[56px]">
              {m.k}
            </span>
            <span className="text-[12px] text-[var(--color-muted)]">{m.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
