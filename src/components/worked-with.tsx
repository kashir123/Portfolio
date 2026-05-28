import { data } from "@/lib/data";
import { SectionHeader } from "./section-header";

export function WorkedWith() {
  return (
    <section className="px-6 py-28 md:px-16 md:py-32">
      <SectionHeader label="Where I've Worked · 05">
        Five{" "}
        <em className="italic text-[var(--color-muted)]">organisations.</em>
      </SectionHeader>

      <ul
        className="grid grid-cols-2 gap-px border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-3 md:grid-cols-5"
      >
        {data.workedWith.map((org) => (
          <li
            key={org}
            className="font-display grid place-items-center bg-[var(--color-bg)] px-6 py-9 text-center text-[18px] leading-[1.2] transition-colors duration-300 hover:bg-[var(--color-bg-2)] md:text-[22px]"
          >
            {org}
          </li>
        ))}
      </ul>
    </section>
  );
}
