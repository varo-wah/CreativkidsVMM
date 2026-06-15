import { Compass, Lightbulb, ShieldCheck } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-electric-500">About</p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            A Creativkids branch built for broader robotics and engineering pathways.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Creativkids VMM keeps the approachable foundation of robotics education while expanding into Arduino,
            Hiwonder robotics, coding, AI foundations and applied engineering projects.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            title="What the center is designed to do"
            description="The goal is not to rush students into advanced tools. The goal is to help them build durable confidence, technical vocabulary and practical problem-solving habits."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <FeatureCard
              title="Structured progression"
              description="Students move through levels based on readiness, not hype or arbitrary age labels."
              icon={Compass}
            />
            <FeatureCard
              title="Creative engineering"
              description="Projects encourage original thinking while still requiring testing, constraints and clear explanations."
              icon={Lightbulb}
            />
            <FeatureCard
              title="Trusted foundations"
              description="Parents can see a practical pathway from first builds to more serious robotics capability."
              icon={ShieldCheck}
            />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
