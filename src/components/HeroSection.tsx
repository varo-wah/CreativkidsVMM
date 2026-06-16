import Image from "next/image";
import { CircuitBoard, Cpu, RadioTower } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";

export function HeroSection() {
  return (
    <section className="grid-pattern relative overflow-hidden bg-navy-950 px-6 py-20 text-white sm:py-24 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-500 to-transparent" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p className="mb-5 inline-flex rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm font-semibold text-red-50">
            Robotics, engineering and coding pathways
          </p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Empowering students through robotics, engineering and intelligent systems.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Creativkids VMM helps students progress from LEGO robotics into Arduino,
            coding, AI foundations and advanced robotics through practical,
            project-based learning.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/programs">Explore Programs</ButtonLink>
            <ButtonLink href="/contact" variant="light">
              Contact Us
            </ButtonLink>
          </div>
        </div>

        <div className="relative min-h-[360px] rounded-lg border border-white/15 bg-white/10 p-5 shadow-glow backdrop-blur">
          <div className="absolute inset-5 rounded-lg border border-red-200/20" />
          <div className="relative grid h-full min-h-[320px] content-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-white/30">
                  <Image
                    src="/ck-education-logo.png"
                    alt="CK Education Creativkids logo"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                    priority
                  />
                </span>
                <div>
                  <p className="text-sm text-slate-300">Learning Lab</p>
                  <p className="mt-1 text-2xl font-bold">VMM Robotics Core</p>
                </div>
              </div>
              <RadioTower aria-hidden="true" className="h-8 w-8 text-electric-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ["Build", "Mechanisms"],
                ["Code", "Logic"],
                ["Sense", "Inputs"],
                ["Iterate", "Testing"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-navy-900/80 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-electric-500">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 rounded-lg bg-white p-4 text-navy-950">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sunshine-400">
                <CircuitBoard aria-hidden="true" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold">Project signal</p>
                <p className="text-sm text-slate-600">Hardware plus software plus student reasoning.</p>
              </div>
              <Cpu aria-hidden="true" className="ml-auto h-6 w-6 text-electric-600" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
