import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Hike & Fly Asia to book a flight, course, or ask about gear.",
};

const details = [
  { label: "Location", value: "Chiang Mai, Thailand" },
  { label: "Email", value: "fly@hikeandfly.asia" },
  { label: "Website", value: "www.hikeandfly.asia" },
  { label: "Hours", value: "Daily, 7:00 AM – 7:00 PM (weather permitting)" },
];

export default function ContactPage() {
  return (
    <section className="py-16">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Contact Us"
            title="Let's plan your next flight"
            description="Questions about tandem flights, hike & fly trips, courses, or gear? Send us a message and our team will get back to you."
          />
          <dl className="grid gap-4 sm:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className="rounded-2xl border border-navy/10 p-5">
                <dt className="text-xs font-semibold uppercase tracking-wide text-navy/50">
                  {item.label}
                </dt>
                <dd className="mt-1 font-semibold text-navy">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-3xl border border-navy/10 p-8 shadow-sm">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
