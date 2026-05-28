import Image from "next/image";
import { SectionHeader } from "./section-header";

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="About · 01" />

      <div className="grid items-end gap-12 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/portrait.jpg"
            alt="Kashir Waseem"
            fill
            className="object-cover object-top"
            priority
          />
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
