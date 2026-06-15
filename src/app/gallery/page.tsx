import { Camera, Cpu, Hammer, Presentation } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Gallery"
};

const galleryItems = [
  { title: "Robot builds", description: "Student robotics mechanisms, prototypes and challenge builds.", icon: Hammer },
  { title: "Electronics projects", description: "Arduino circuits, sensor experiments and microcontroller prototypes.", icon: Cpu },
  { title: "Classroom moments", description: "Hands-on learning, collaboration and debugging in progress.", icon: Camera },
  { title: "Project showcases", description: "Student presentations and completed engineering challenges.", icon: Presentation }
];

export default function GalleryPage() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Gallery"
          title="A placeholder gallery prepared for real class media"
          description="Use this page to add approved classroom photos, student projects and showcase material when assets are available."
          headingLevel="h1"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="min-h-[250px] rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-950 text-electric-500">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <h2 className="mt-8 text-xl font-bold text-slate-950">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
