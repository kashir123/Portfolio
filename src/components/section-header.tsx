import type { ReactNode } from "react";

export function SectionHeader({
  label,
  children,
}: {
  label: string;
  children?: ReactNode;
}) {
  return (
    <>
      <div className="mb-14 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[var(--color-fg)]"
        />
        <span className="font-mono-label">{label}</span>
      </div>
      {children && (
        <h2 className="font-display mb-20 m-0 max-w-[18ch] text-[clamp(40px,7vw,96px)] leading-[0.95] tracking-[-0.025em]">
          {children}
        </h2>
      )}
    </>
  );
}
