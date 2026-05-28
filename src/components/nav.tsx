import Link from "next/link";
import { data } from "@/lib/data";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
] as const;

export function Nav() {
  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center border-b border-[var(--color-line)] bg-[rgba(10,10,10,0.7)] px-6 py-5 backdrop-blur-md md:px-16 md:py-6"
    >
      <Link
        href="#top"
        className="text-[13px] tracking-[0.12em] uppercase md:text-[14px]"
      >
        {data.name}
      </Link>

      <ul className="hidden gap-7 justify-self-center md:flex">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13px] text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-fg)]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="justify-self-end">
        <Link
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-fg)] px-4 py-2 text-[11px] tracking-[0.08em] uppercase text-[var(--color-bg)] transition-opacity hover:opacity-90 md:text-[12px]"
        >
          Get in touch
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </nav>
  );
}
