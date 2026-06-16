import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { href: "/programs", label: "Programs" },
  { href: "/student-learning", label: "Student Learning" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-slate-200">
              <Image
                src="/ck-education-logo.png"
                alt="CK Education Creativkids logo"
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
            </span>
            <div>
              <p className="font-bold text-slate-950">Creativkids VMM</p>
              <p className="text-sm text-slate-500">Robotics, coding and engineering education.</p>
            </div>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-6 text-slate-600">
            A future-ready Creativkids branch for students learning LEGO robotics,
            Arduino, Hiwonder platforms, coding and applied engineering.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-3 md:justify-end">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="focus-ring rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-950">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
