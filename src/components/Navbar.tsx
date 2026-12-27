"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { programs } from "@/data/programs";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/student-learning", label: "Learning" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About us" }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const programPage = programs.some(({ slug }) => pathname === `/${slug}` && slug !== "student-learning");

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-white">
      <nav
        aria-label="Main"
        className="site-width flex h-[72px] items-center justify-between gap-2 max-[350px]:gap-1 lg:h-[84px]"
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
      >
        <Link href="/" className="wordmark flex shrink-0 items-center gap-2 max-[350px]:gap-1 max-[350px]:text-sm sm:gap-2.5">
          <Image src="/ck-education-logo.png" width={54} height={56} alt="CK Education" className="w-9 sm:w-[52px]" priority />
          <span>Creativkids <span className="text-electric-500">VMM</span></span>
        </Link>
        <button
          type="button"
          ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-links"
          onClick={() => setOpen(!open)}
          className="order-last -mr-2 p-2 lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="main-links" className={`nav-links ${open ? "flex" : "hidden"} lg:flex`}>
          {navItems.map(({ href, label }) => (
            <Link key={href} href={href}
              aria-current={pathname === href ? "page" : programPage && href === "/programs" ? "location" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
        <Link href="/contact" className="action action-red ml-auto shrink-0 max-sm:gap-1 max-sm:px-3 max-sm:text-[13px] lg:ml-0">
          <span>Contact<span className="max-sm:hidden"> us</span></span>
          <ArrowUpRight className="max-[370px]:hidden" size={18} strokeWidth={2.4} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
