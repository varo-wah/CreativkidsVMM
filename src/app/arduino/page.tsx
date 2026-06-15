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
      <section className="bg-navy-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-electric-500">Arduino</p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Electronics and microcontroller projects for students ready to prototype.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Arduino helps students connect code to real components, moving from robotics kits into circuits, sensors and practical engineering devices.
          </p>
        </div>
      </section>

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
