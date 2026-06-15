import { CalendarDays } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { SectionHeader } from "@/components/SectionHeader";
import { events } from "@/data/events";

export const metadata = {
  title: "Events"
};

export default function EventsPage() {
  return (
    <>
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Events"
            title="Workshops, project weeks and robotics showcases"
            description="Event details are intentionally conservative until confirmed dates, prices and registration capacity are available."
            headingLevel="h1"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {events.map((event) => (
              <article key={event.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <CalendarDays aria-hidden="true" className="h-6 w-6 text-electric-600" />
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {event.status}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-950">{event.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{event.description}</p>
                <p className="mt-5 text-sm font-semibold text-slate-800">Audience: {event.audience}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Want updates for upcoming events?" description="Send a parent or student inquiry and mention the type of workshop you are interested in." />
    </>
  );
}
