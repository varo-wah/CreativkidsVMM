import { BookOpenCheck, GraduationCap, Hammer, Trophy, UserRoundCog } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { HeroSection } from "@/components/HeroSection";
import { LearningPathway } from "@/components/LearningPathway";
import { ProgramCard } from "@/components/ProgramCard";
import { SectionHeader } from "@/components/SectionHeader";
import { programs } from "@/data/programs";

const whyItems = [
  {
    title: "Hands-on learning",
    description: "Students build, test and improve physical systems instead of only watching demonstrations.",
    icon: Hammer
  },
  {
    title: "Project-based curriculum",
    description: "Lessons are structured around practical challenges that connect mechanics, electronics and code.",
    icon: BookOpenCheck
  },
  {
    title: "Competition-ready skills",
    description: "Students develop debugging, teamwork and presentation habits useful for robotics challenges.",
    icon: Trophy
  },
  {
    title: "Beginner to advanced pathways",
    description: "The pathway can grow from LEGO robotics into Arduino, AI foundations and advanced platforms.",
    icon: GraduationCap
  }
];

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Programs"
            title="Robotics pathways built for progression"
            description="Creativkids VMM introduces students to robotics with accessible tools, then extends their capability through engineering projects and more advanced platforms."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Why Creativkids VMM"
            title="A learning center for students who need more than worksheets"
            description="The center is designed for students who learn by building, observing, debugging and explaining their decisions."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {whyItems.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Learning pathway"
            title="A clear route from first robot to advanced systems"
            description="Students can start with guided robotics foundations and progress toward independent engineering projects."
          />
          <div className="mt-10">
            <LearningPathway />
          </div>
        </div>
      </section>

      <section className="bg-navy-950 px-6 py-20 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-electric-500">
              Student portal foundation
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Prepared for lessons, projects, quizzes and progress tracking
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              The first version keeps learning content public and simple while preserving a clean route toward future student dashboards and admin-managed modules.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Lessons", "Projects", "Quizzes", "Progress tracking"].map((item) => (
              <div key={item} className="rounded-lg border border-white/15 bg-white/10 p-5">
                <UserRoundCog aria-hidden="true" className="mb-4 h-6 w-6 text-solar-400" />
                <h3 className="font-semibold">{item}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Structured for future authenticated learning pages without adding premature backend complexity.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
