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
      <section className="bg-navy-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-electric-500">Advanced Robotics</p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Hiwonder robotics, servo control and applied automation projects.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            This pathway is for students who are ready to work with more capable robotics platforms and more demanding engineering tradeoffs.
          </p>
        </div>
      </section>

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
