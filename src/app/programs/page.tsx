import { CTASection } from "@/components/CTASection";
import { LearningPathway } from "@/components/LearningPathway";
import { ProgramCard } from "@/components/ProgramCard";
import { SectionHeader } from "@/components/SectionHeader";
import { programs } from "@/data/programs";

export const metadata = {
  title: "Programs"
};

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Programs"
            title="What would you like to build?"
            description="Compare projects and experience levels, then select a program to explore the skills behind it."
            headingLevel="h1"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} details />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Pathway"
            title="From first build to independent projects"
            description="Each stage introduces a new challenge, from moving a single motor to coordinating a whole robot."
          />
          <div className="mt-10">
            <LearningPathway />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
