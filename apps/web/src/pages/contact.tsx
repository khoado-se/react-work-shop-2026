import { FeatureStrip } from "../components/feature-strip";
import { PageHero } from "../components/page-hero";
import { ContactInfoPanel } from "../features/contact/components/contact-info-panel";
import { ContactForm } from "../features/contact/components/contact-form";
import type { ContactInfoBlock } from "../features/contact/types";

const contactInfoBlocks: ContactInfoBlock[] = [
  {
    title: "Address",
    content: ["236 5th SE Avenue, New York NY10000, United States"],
  },
  {
    title: "Phone",
    content: ["Mobile: +(84) 546-6789", "Hotline: +(84) 456-6789"],
  },
  {
    title: "Working Time",
    content: [
      "Monday-Friday: 9:00 - 22:00",
      "Saturday-Sunday: 9:00 - 21:00",
    ],
  },
];

export function ContactPage() {
  return (
    <>
      <PageHero backgroundImageSrc="/images/common/common-09.png" title="Contact" />

      <section className="py-24">
        <div className="mx-auto w-[min(1058px,calc(100%-32px))]">
          <div className="mx-auto mb-20 max-w-[644px] text-center">
            <h2 className="text-4xl font-semibold">Get In Touch With Us</h2>
            <p className="mt-2 text-[#898989]">
              For more information about our product and services, please feel free to
              drop us an email. Our staff will always be there to help you out.
            </p>
          </div>

          <div className="grid gap-14 lg:grid-cols-[393px_1fr]">
            <ContactInfoPanel blocks={contactInfoBlocks} />

            <ContactForm />
          </div>
        </div>
      </section>

      <FeatureStrip />
    </>
  );
}