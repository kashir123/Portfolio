import { data } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] px-6 py-7 text-[12px] text-[var(--color-muted)] text-center md:px-16">
      <span>
        © {new Date().getFullYear()} {data.name}. All rights reserved.
      </span>
    </footer>
  );
}
