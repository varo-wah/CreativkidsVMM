import { pathways } from "@/data/pathways";

export function LearningPathway() {
  return (
    <ol className="grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {pathways.map(({ level, title, description, icon: Icon }, index) => (
        <li key={level} className="relative pl-16 sm:pl-0 sm:pr-6">
          {index < pathways.length - 1 && (
            <span aria-hidden="true" className="absolute left-14 right-2 top-6 hidden border-t-2 border-dashed border-stone-300 lg:block" />
          )}
          <span className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full bg-sunshine-400 sm:static sm:mb-5">
            <Icon aria-hidden="true" size={24} />
          </span>
          <p className="text-xs font-extrabold uppercase tracking-widest text-electric-600">{level}</p>
          <h3 className="mt-2 text-xl font-bold">{title}</h3>
          <p className="mt-2 text-[15px] leading-6 text-slate-600">{description}</p>
        </li>
      ))}
    </ol>
  );
}
