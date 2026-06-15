import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Contact"
};

const inquiryTypes = ["Parent inquiry", "Student inquiry", "Program placement", "Workshop or event"];

export default function ContactPage() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title="Start with the student’s goals and current experience"
            description="This form is UI-only for now. Connect it to a form provider or backend endpoint when operations are ready."
            headingLevel="h1"
          />
          <div className="mt-10 space-y-5">
            <div className="flex gap-4 rounded-lg border border-slate-200 bg-white p-5">
              <MapPin aria-hidden="true" className="h-6 w-6 shrink-0 text-electric-600" />
              <div>
                <h2 className="font-semibold text-slate-950">Location</h2>
                <p className="mt-1 text-sm text-slate-600">Creativkids VMM location placeholder. Replace with full address when confirmed.</p>
              </div>
            </div>
            <div className="flex gap-4 rounded-lg border border-slate-200 bg-white p-5">
              <MessageCircle aria-hidden="true" className="h-6 w-6 shrink-0 text-electric-600" />
              <div>
                <h2 className="font-semibold text-slate-950">WhatsApp</h2>
                <p className="mt-1 text-sm text-slate-600">WhatsApp/contact number placeholder for parent inquiries.</p>
              </div>
            </div>
            <div className="flex gap-4 rounded-lg border border-slate-200 bg-white p-5">
              <Mail aria-hidden="true" className="h-6 w-6 shrink-0 text-electric-600" />
              <div>
                <h2 className="font-semibold text-slate-950">Email</h2>
                <p className="mt-1 text-sm text-slate-600">hello@creativkids-vmm.example</p>
              </div>
            </div>
          </div>
        </div>

        <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" aria-label="Inquiry form">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-800">Parent or student name</span>
              <input className="focus-ring mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm" placeholder="Your name" type="text" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-800">Contact number</span>
              <input className="focus-ring mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm" placeholder="WhatsApp or phone" type="tel" />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-800">Email</span>
              <input className="focus-ring mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm" placeholder="you@example.com" type="email" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-800">Inquiry category</span>
              <select className="focus-ring mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm" defaultValue="Parent inquiry">
                {inquiryTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-800">Student age</span>
              <input className="focus-ring mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm" placeholder="Example: 9" type="text" />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-800">Message</span>
              <textarea className="focus-ring mt-2 min-h-36 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm" placeholder="Tell us about the student’s robotics, coding or engineering interests." />
            </label>
          </div>
          <button
            type="button"
            className="focus-ring mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            Send Inquiry
            <Send aria-hidden="true" className="h-4 w-4" />
          </button>
          <p className="mt-4 text-xs leading-5 text-slate-500">
            Submission is not connected yet. This UI is ready for a future form endpoint or CRM integration.
          </p>
        </form>
      </div>
    </section>
  );
}
