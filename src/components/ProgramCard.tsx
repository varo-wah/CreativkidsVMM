import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Program } from "@/data/programs";

const backgrounds = {
  yellow: "bg-[#fff1bb]",
  green: "bg-[#dcf3dc]",
  red: "bg-[#ffe0d9]",
  slate: "bg-[#eae5ff]"
};

export function ProgramCard({ program, details = false }: { program: Program; details?: boolean }) {
  return (
    <Link href={`/${program.slug}`} className={`group flex flex-col rounded-3xl p-6 lg:px-5 xl:px-6 ${backgrounds[program.accent]}`}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[1.55rem] font-bold leading-[1.12]">{program.title}</h3>
        <span className="rounded-full bg-white p-2 transition-colors group-hover:bg-slate-950 group-hover:text-white">
          <ArrowUpRight size={20} aria-hidden="true" />
        </span>
      </div>
      <Image src={`/${program.slug}.webp`} width={600} height={600} alt=""
        className="mx-auto mb-5 mt-auto w-3/4 max-w-48 pt-4 drop-shadow-lg transition-transform duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105" />
      <p className="text-[15px] leading-6 text-slate-700">{program.summary}</p>
      {details && <p className="mt-4 border-t border-black/10 pt-4 text-sm font-bold">{program.audience}</p>}
    </Link>
  );
}
