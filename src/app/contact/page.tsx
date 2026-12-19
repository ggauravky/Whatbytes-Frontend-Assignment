import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach out to Trove support about products, sizing, or orders.",
};

export default function ContactPage() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#14171A]">
          Contact
        </h1>
        <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#5B6470]">
          Questions about product specifications, sizing, or a demo order? Send
          a note and our team responds within one business day.
        </p>

        <dl className="mt-8 space-y-4 border-t border-[#E5E7EB] pt-6 text-sm">
          <div>
            <dt className="font-medium text-[#14171A]">Support email</dt>
            <dd className="mt-0.5 text-[#5B6470]">hello@trovestore.example</dd>
          </div>
          <div>
            <dt className="font-medium text-[#14171A]">Hours</dt>
            <dd className="mt-0.5 text-[#5B6470]">Monday – Friday, 9am – 6pm</dd>
          </div>
        </dl>
      </div>

      <div>
        <ContactForm />
      </div>
    </div>
  );
}
