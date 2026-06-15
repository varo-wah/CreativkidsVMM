import { pathways } from "@/data/pathways";

export function LearningPathway() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {pathways.map((pathway, index) => {
        const Icon = pathway.icon;

        return (
          <article key={pathway.level} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-electric-600">0{index + 1}</span>
              <Icon aria-hidden="true" className="h-5 w-5 text-slate-500" />
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
              {pathway.level}
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-950">{pathway.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{pathway.description}</p>
          </article>
        );
      })}
    </div>
  );
}
