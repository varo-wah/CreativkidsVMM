import Image from "next/image";
import { programs } from "@/data/programs";

export function ProgramIntro({ slug }: { slug: string }) {
  const program = programs.find((item) => item.slug === slug);
  if (!program) throw new Error(`Missing program: ${slug}`);

  return (
    <section className="bg-[#fffbf1]">
      <div className="site-width grid items-center gap-8 py-12 sm:grid-cols-[1.5fr_1fr] lg:py-16">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-electric-600">{program.audience}</p>
          <h1 className="section-title">{program.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">{program.description}</p>
          <div className="mt-7 max-w-xl border-l-4 border-sunshine-400 pl-5">
            <h2 className="text-xl font-bold">Project idea · {program.project.name}</h2>
            <p className="mt-2 leading-7 text-slate-700">{program.project.challenge}</p>
          </div>
        </div>
        <Image className="mx-auto w-2/3 max-w-80 drop-shadow-xl" priority src={`/${slug}.webp`} width={600} height={600} alt="" />
      </div>
    </section>
  );
}
