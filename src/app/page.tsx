import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { HeroSection } from "@/components/HeroSection";
import { LearningPathway } from "@/components/LearningPathway";
import { ProgramCard } from "@/components/ProgramCard";
import { programs } from "@/data/programs";

export default function Home() {
  return (
    <>
      <HeroSection />
      <section className="bg-white py-12 sm:pb-16">
        <div className="site-width">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <h2 className="section-title max-[350px]:text-[1.7rem]">Our programs</h2>
            <Link href="/programs" className="group flex items-center gap-2 text-sm font-bold text-electric-600 sm:text-base">
              <span>View all<span className="max-sm:hidden"> programs</span></span> <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>
      <section className="site-width py-16">
        <h2 className="section-title mb-9">How students progress</h2>
        <LearningPathway />
      </section>
      <CTASection />
    </>
  );
}
