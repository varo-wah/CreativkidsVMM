import { BarChart3, BookOpen, ClipboardCheck, FolderKanban } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeader } from "@/components/SectionHeader";
import { learningModules } from "@/data/pathways";

export const metadata = {
  title: "Student Learning"
};

export default function StudentLearningPage() {
  return (
    <>
      <section className="bg-navy-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-electric-500">Student Learning</p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            A foundation for future learning modules and student dashboards.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            This page previews the learning structure without claiming a full LMS is available. It is ready to evolve into authenticated lessons, projects and progress tools.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader title="Learning system preview" description="The structure separates content areas cleanly so future admin and student pages can be added without redesigning the public site." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard title="Learning modules" description="Organized lessons for robotics, electronics, coding and applied AI foundations." icon={BookOpen} />
            <FeatureCard title="Project library" description="Build briefs, challenge prompts and reflection questions for hands-on work." icon={FolderKanban} />
            <FeatureCard title="Skill tracks" description="Pathways for beginner robotics, Arduino, advanced robotics and coding foundations." icon={ClipboardCheck} />
            <FeatureCard title="Progress dashboard" description="A future student dashboard can track completion, project evidence and next steps." icon={BarChart3} />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Sample modules" title="Initial module library" description="These are realistic placeholders for the future learning system and can be replaced with real curriculum data." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {learningModules.map((module, index) => (
              <article key={module} className="rounded-lg border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold text-electric-600">Module {index + 1}</p>
                <h3 className="mt-3 text-lg font-bold text-slate-950">{module}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Lesson outline, project checkpoint and quiz fields can be connected here when the student portal is introduced.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto rounded-lg border border-slate-200 bg-navy-950 p-8 text-white md:max-w-6xl md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-solar-400">Coming soon</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Student dashboard</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
            Future versions can include sign-in, assigned lessons, project submissions, quiz history and progress tracking. Those features are intentionally not built until the data model is defined.
          </p>
        </div>
      </section>
    </>
  );
}
