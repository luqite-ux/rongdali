import { InquiryForm } from "@/components/inquiry-form";
import { SectionHeading } from "@/components/section-heading";
import { company } from "@/lib/site-data";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "Contact",
  description: "Contact Rongdali to discuss custom environmental equipment, dust collection systems, drying equipment, separators, and industrial heaters.",
  ...canonicalMetadata("/contact")
};

export default function ContactPage() {
  return (
    <section className="industrial-grid px-5 py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Send your industrial equipment project inquiry"
            titleAs="h1"
            body="Share your product category, dimensions, material, working temperature, process medium, quantity, and destination country. Rongdali will review the details for technical discussion."
          />
          <div className="mt-8 rounded-[8px] border border-blue-100 bg-white p-6 shadow-lift">
            <h2 className="text-xl font-semibold text-ink">{company.name}</h2>
            <div className="mt-4 space-y-3 text-sm font-semibold text-steel">
              {company.phones.map((phone) => (
                <p key={phone}>{phone}</p>
              ))}
              <p>{company.email}</p>
              <p>{company.address}</p>
            </div>
          </div>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
