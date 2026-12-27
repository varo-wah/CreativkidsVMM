import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProgramIntro } from "@/components/ProgramIntro";
import { RobotExplorer } from "@/components/RobotExplorer";
import { SectionHeader } from "@/components/SectionHeader";
import { learningModules } from "@/data/pathways";

export const metadata = { title: "Student Learning" };

export default function StudentLearningPage() {
  return (
    <>
      <ProgramIntro slug="student-learning" />
      <section className="site-width py-16">
        <SectionHeader eyebrow="Student learning" title="Sample learning modules"
          description="Explore a skill track and try one of these project questions." />
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {learningModules.map(({ title, prompt, track }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-bold text-electric-600">{track}</p>
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{prompt}</p>
            </article>
          ))}
        </div>
        <Link href="/gallery" className="action action-outline mt-6">Project library <ArrowRight size={18} /></Link>
      </section>
      <RobotExplorer />
      <section className="bg-navy-950 py-14 text-white">
        <div className="site-width">
          <p className="text-sm font-bold uppercase tracking-widest text-solar-400">Coming soon</p>
          <h2 className="mt-3 text-3xl font-bold">Student dashboard</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-300">
            A place to revisit lessons, keep track of projects, and see progress across skill tracks.
          </p>
        </div>
      </section>
    </>
  );
}
