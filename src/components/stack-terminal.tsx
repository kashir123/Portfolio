import { data } from "@/lib/data";
import { SectionHeader } from "./section-header";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "-");

export function StackTerminal() {
  const entries = Object.entries(data.stack);

  return (
    <section id="stack" className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="Stack · 04">
        Tools currently in{" "}
        <em className="italic text-[var(--color-muted)]">rotation.</em>
      </SectionHeader>

      <div className="overflow-hidden rounded-md border border-[var(--color-line)] bg-[var(--color-bg-2)] font-[var(--font-mono),monospace] text-[13px]">
        {/* Window chrome */}
        <div
          className="flex gap-1.5 border-b border-[var(--color-line)] px-3.5 py-2.5"
          aria-hidden="true"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-line)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-line)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-line)]" />
        </div>

        {/* Body */}
        <div className="px-6 py-6 leading-[1.8] md:px-7">
          {entries.map(([cat, items]) => (
            <div key={cat} className="mb-3">
              <span className="text-[var(--color-muted)]">
                $ stack --{slug(cat)}
              </span>
              <br />
              <span className="text-[var(--color-fg)]">
                {"  "}→ {items.join(", ")}
              </span>
            </div>
          ))}
          <span className="text-[var(--color-muted)]">$ _</span>
        </div>
      </div>
    </section>
  );
}
