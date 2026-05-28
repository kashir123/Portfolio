import { SectionHeader } from "./section-header";

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="About · 01" />

      <div className="grid items-end gap-12 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <div
          aria-label="Portrait placeholder — drop your photo into /public/portrait.jpg and replace this div with next/image"
          className="grid aspect-[4/5] place-items-center border border-[var(--color-line)] bg-[var(--color-bg-2)] text-[var(--color-muted)]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent 0, transparent 8px, rgba(245,244,239,0.05) 8px, rgba(245,244,239,0.05) 9px)",
          }}
        >
          <span className="font-mono-label">[ portrait ]</span>
        </div>

        <div className="flex flex-col gap-5">
          <p className="font-display m-0 max-w-[22ch] text-[24px] leading-[1.3] md:text-[32px]">
            Three years writing{" "}
            <em className="italic text-[var(--color-muted)]">Java</em> and React
            inside two regulated banks taught me how to ship carefully.
          </p>
          <p className="font-display m-0 max-w-[22ch] text-[24px] leading-[1.3] md:text-[32px]">
            An MSc in Data Science from{" "}
            <em className="italic text-[var(--color-muted)]">Hertfordshire</em>{" "}
            taught me the rest.
          </p>
          <p className="font-display m-0 max-w-[22ch] text-[24px] leading-[1.3] md:text-[32px]">
            I&apos;m based in London, available for remote, and happy to be in
            Manchester three days a week.
          </p>
        </div>
      </div>
    </section>
  );
}
