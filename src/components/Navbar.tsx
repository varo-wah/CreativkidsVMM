import Link from "next/link";
import { Bot } from "lucide-react";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/student-learning", label: "Learning" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Main navigation">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-lg">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-950 text-electric-500">
            <Bot aria-hidden="true" className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-bold leading-4 text-slate-950">Creativkids VMM</span>
            <span className="block text-xs font-medium text-slate-500">Robotics Learning Center</span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          className="focus-ring hidden rounded-lg bg-navy-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800 sm:inline-flex"
        >
          Inquire
        </Link>
      </nav>
    </header>
  );
}
