import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { programs } from "@/data/programs";

export const metadata = { title: "Project gallery" };

export default function GalleryPage() {
  return (
    <section className="site-width py-16">
      <SectionHeader
        eyebrow="Project gallery"
        title="What can you build?"
        description="Explore these illustrated project ideas. Pick a challenge to see the program behind it."
        headingLevel="h1"
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {programs.map(({ title, slug, project }) => (
          <Link key={slug} href={`/${slug}`} className="group flex flex-col items-center gap-7 rounded-3xl border border-slate-200 bg-white p-7 sm:flex-row">
            <Image src={`/${slug}.webp`} alt="" width={600} height={600}
              className="w-44 drop-shadow-lg transition-transform motion-safe:group-hover:-rotate-3 sm:w-1/3" />
            <div>
              <h2 className="text-2xl font-bold">{project.name}</h2>
              <p className="my-4 leading-7 text-slate-600">{project.challenge}</p>
              <span className="inline-flex items-center gap-1 font-bold text-electric-600">{title} <ArrowUpRight size={18} /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
