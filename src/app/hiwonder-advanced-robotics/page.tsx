import { ProgramIntro } from "@/components/ProgramIntro";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeader } from "@/components/SectionHeader";
import { advancedProgramHighlights } from "@/data/programs";

export const metadata = {
  title: "Hiwonder and Advanced Robotics"
};

export default function HiwonderAdvancedRoboticsPage() {
  return (
    <>
      <ProgramIntro slug="hiwonder-advanced-robotics" />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader title="Advanced program focus" description="Students learn to treat robots as integrated systems that require calibration, testing and disciplined iteration." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {advancedProgramHighlights.map((item) => (
              <FeatureCard key={item.title} title={item.title} description={item.text} icon={item.icon} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
