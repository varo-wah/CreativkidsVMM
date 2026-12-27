import { ProgramIntro } from "@/components/ProgramIntro";
import { Cable, Cpu, Zap } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Arduino"
};

export default function ArduinoPage() {
  return (
    <>
      <ProgramIntro slug="arduino" />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader title="Core learning areas" description="Students build confidence with components, logic and safe experimentation." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <FeatureCard title="Circuit basics" description="Understand breadboards, wiring, resistance and safe component handling." icon={Cable} />
            <FeatureCard title="Input and output" description="Program LEDs, buzzers, buttons, sensors and simple actuator responses." icon={Zap} />
            <FeatureCard title="Microcontroller logic" description="Write code that reads signals, makes decisions and controls hardware." icon={Cpu} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
