import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { lineFlow } from "@/lib/site-data";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "Applications",
  description: "Rongdali equipment applications for cement, steel, boilers, building materials, metallurgy, chemical production, grain processing, mining, manufactured sand, and aggregate yards.",
  ...canonicalMetadata("/applications")
};

export default function ApplicationsPage() {
  return (
    <section className="industrial-grid px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Solutions"
          title="Application planning from process conditions to equipment selection"
          titleAs="h1"
          body="Rongdali supports project discussions around material, medium, temperature, airflow, dust condition, and plant layout so buyers can choose a practical equipment path."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {lineFlow.map((step, index) => (
            <div key={step} className="rounded-[8px] border border-blue-100 bg-white p-6 shadow-lift">
              <p className="text-sm font-black text-brand-orange">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 text-xl font-semibold text-ink">{step}</h2>
              <p className="mt-3 text-sm leading-7 text-steel">Configure this stage around product type, working condition, custom dimensions, destination, and available production-site space.</p>
            </div>
          ))}
        </div>
        <Link href="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-4 text-sm font-bold text-white">
          Discuss an Equipment Project <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
