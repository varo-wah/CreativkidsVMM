import { ButtonLink } from "@/components/ButtonLink";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Which program fits your child?",
  description = "Tell us what your child likes to build and what they’ve tried so far. We can help you choose a first project."
}: CTASectionProps) {
  return (
    <section className="bg-navy-950 px-6 py-16 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
        </div>
        <ButtonLink href="/contact">
          Contact us
        </ButtonLink>
      </div>
    </section>
  );
}
