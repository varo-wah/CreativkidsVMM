import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Program } from "@/data/programs";
import { cn } from "@/lib/utils";

const accentClasses = {
  red: "bg-electric-500 text-white",
  yellow: "bg-sunshine-400 text-navy-950",
  green: "bg-solar-400 text-navy-950",
  slate: "bg-slate-900 text-white"
};

export function ProgramCard({ program }: { program: Program }) {
  const Icon = program.icon;

  return (
    <article className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-electric-500 hover:shadow-glow">
      <div className={cn("mb-6 flex h-12 w-12 items-center justify-center rounded-lg", accentClasses[program.accent])}>
        <Icon aria-hidden="true" className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold text-slate-950">{program.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{program.summary}</p>
      <Link
        href={`/${program.slug}`}
        className="focus-ring mt-6 inline-flex items-center gap-2 text-sm font-semibold text-electric-600"
        aria-label={`Learn more about ${program.title}`}
      >
        Learn more
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
