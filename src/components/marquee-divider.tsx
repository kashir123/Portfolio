const TOKENS = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Jenkins",
  "AWS",
  "Distributed Systems",
] as const;

export function MarqueeDivider() {
  // Duplicate once for a seamless loop (CSS translates by -50%).
  const sequence = [...TOKENS, ...TOKENS, ...TOKENS, ...TOKENS, ...TOKENS, ...TOKENS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-[var(--color-line)] py-4"
    >
      <div className="inline-flex animate-marquee gap-10">
        {sequence.map((token, i) => (
          <span
            key={`${token}-${i}`}
            className="font-display text-[18px] italic text-[var(--color-muted)]"
          >
            {token}
            <span className="ml-10 text-[var(--color-muted)]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
