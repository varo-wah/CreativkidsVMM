import { MessageCircle } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { InquiryDraft } from "./InquiryDraft";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="site-width grid grid-cols-1 items-start gap-9 py-14 lg:grid-cols-[.85fr_1fr] lg:py-24">
      <div>
        <SectionHeader
          eyebrow="Contact"
          title="Ask about a class"
          description="Choose a topic and personalize the message. You can copy it into an existing conversation with Creativkids VMM."
          headingLevel="h1"
        />
        <div className="mt-8 flex max-w-md items-start gap-3 rounded-2xl bg-amber-100 p-5">
          <MessageCircle className="shrink-0" aria-hidden="true" />
          <p className="text-sm leading-6">Direct contact details aren’t available here yet. Your draft stays on this device until you share it yourself.</p>
        </div>
      </div>
      <InquiryDraft />
    </section>
  );
}
