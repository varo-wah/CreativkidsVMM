import { ProgramIntro } from "@/components/ProgramIntro";
import { Cog, Puzzle, ScanSearch } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "LEGO Robotics"
};

export default function LegoRoboticsPage() {
  return (
    <>
      <ProgramIntro slug="lego-robotics" />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader title="What students practice" description="The program prioritizes repeatable building habits and observable cause-and-effect learning." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <FeatureCard title="Mechanical builds" description="Students explore gears, structures, friction and stability through guided robot designs." icon={Cog} />
            <FeatureCard title="Sensor decisions" description="Learners use sensor input to make robots respond to distance, color and movement." icon={ScanSearch} />
            <FeatureCard title="Challenge thinking" description="Students improve a robot by testing assumptions and explaining what changed." icon={Puzzle} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
