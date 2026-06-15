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
            title="Choose the right entry point, then keep building"
            description="Each program is designed as part of a wider pathway. Students can begin with guided robotics and grow toward electronics, coding and advanced systems."
            headingLevel="h1"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Pathway"
            title="A practical structure for mixed experience levels"
            description="Students should not be pushed into complex tools before their thinking is ready. The pathway gives them room to mature."
          />
          <div className="mt-10">
            <LearningPathway />
          </div>
        </div>
      </section>

      <CTASection title="Unsure where to start?" description="Send an inquiry with the student’s age, prior experience and interests. We will recommend a suitable first pathway." />
    </>
  );
}
