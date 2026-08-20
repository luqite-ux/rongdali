import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { company, metrics } from "@/lib/site-data";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "About Us",
  description: "Learn about Jiangsu Rongdali Machinery, a Yancheng manufacturer of environmental equipment and industrial heating products.",
  ...canonicalMetadata("/about")
};

export default function AboutPage() {
  return (
    <section className="px-5 py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="About Rongdali"
            title="A Yancheng manufacturer focused on custom industrial equipment"
            titleAs="h1"
            body={`${company.name} is a high-tech enterprise engaged in environmental protection equipment, energy-saving systems, and building-material process equipment. Its RDL systems and industrial heating products serve cement, steel, boiler, metallurgy, chemical, grain, mining, and aggregate applications.`}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {metrics.slice(0, 6).map((metric) => (
              <div key={metric.label} className="rounded-[8px] border border-blue-100 bg-white p-5 shadow-lift">
                <p className="text-2xl font-black text-brand-blue">{metric.value}</p>
                <p className="mt-2 text-xs font-semibold text-steel">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[560px] overflow-hidden rounded-[8px] shadow-lift">
          <Image src="/assets/factory-gate.jpg" alt="Rongdali factory entrance" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}
