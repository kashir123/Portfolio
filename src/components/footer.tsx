import { data } from "@/lib/data";

export function Footer() {
  return (
    <footer className="flex flex-col gap-2 border-t border-[var(--color-line)] px-6 py-7 text-[12px] text-[var(--color-muted)] md:flex-row md:items-center md:justify-between md:px-16">
      <span>
        © {new Date().getFullYear()} {data.name}. All rights reserved.
      </span>
      <span>Set in Fraunces &amp; JetBrains Mono</span>
    </footer>
  );
}
