import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MotionHero } from "@/components/motion-hero";
import { AnimatedMetric } from "@/components/animated-metric";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { getProducts } from "@/lib/products-db";
import { capabilityCards, company, faqItems, galleryImages, lineFlow, metrics } from "@/lib/site-data";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  ...canonicalMetadata("/")
};

export const revalidate = 60;

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      <section className="industrial-grid overflow-hidden px-5 py-12 md:py-18 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="reveal-up">
            <p className="text-sm font-black uppercase tracking-[0.26em] text-brand-orange">RDL Industrial Systems</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-6xl">
              Environmental Equipment & Industrial Heating Built for Custom Projects
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-steel">
              {company.name} manufactures RDL drying, powder separation, dust collection, and electric heating equipment for overseas buyers who need practical engineering support.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-4 text-sm font-bold text-white shadow-lift hover:bg-blue-800">
                Send Inquiry <ArrowRight size={17} />
              </Link>
              <Link href="/products" className="inline-flex items-center gap-2 rounded-full border border-brand-blue bg-white/80 px-6 py-4 text-sm font-bold text-brand-blue hover:bg-brand-sky">
                Explore Products
              </Link>
            </div>
          </div>
          <MotionHero />
        </div>
      </section>

      <section className="px-5 py-14 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card rounded-[8px] border border-blue-100 bg-white p-5 shadow-lift">
              <p className="text-3xl font-black text-brand-blue">
                <AnimatedMetric value={metric.value} />
              </p>
              <p className="mt-2 text-sm font-semibold text-steel">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Product Systems"
            title="Equipment families for process plants and heating applications"
            body="Rongdali groups products by production role, making it easier for buyers to discuss equipment selection, site conditions, and custom specifications."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/72 px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Turnkey Flow"
            title="From requirement review to technical handover"
            body="Custom industrial equipment depends on early specification clarity. The workflow keeps product selection, fabrication, inspection, and packing visible for global buyers."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-7">
            {lineFlow.map((step, index) => (
              <div key={step} className="process-step relative rounded-[8px] border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-5 shadow-lift" style={{ "--step-delay": `${index * 90}ms` } as CSSProperties}>
                <p className="text-xs font-black text-brand-red">0{index + 1}</p>
                <p className="mt-3 text-sm font-bold text-ink">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Manufacturing"
            title="A practical factory foundation for custom line projects"
            body="The factory combines a 30 mu footprint, seven workshops, domestic fabrication equipment, and custom project experience for non-standard industrial machinery."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilityCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="rounded-[8px] border border-blue-100 bg-white p-5 shadow-lift">
                  <Icon className="text-brand-blue" />
                  <h3 className="mt-4 text-lg font-bold text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-steel">{card.body}</p>
                </div>
              );
            })}
          </div>
          <div className="factory-showcase mt-8 relative aspect-[16/7] min-h-[360px] overflow-hidden rounded-[8px] border border-white bg-gradient-to-br from-white via-blue-50 to-white shadow-lift">
            <Image
              src="/assets/factory-campus.jpg"
              alt="Rongdali factory campus"
              fill
              loading="eager"
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-blue-50 via-white to-red-50/40 px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Factory Gallery" title="Real equipment, workshops, and site scenes" align="center" />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {galleryImages.map((image) => (
              <figure key={image.src} className="overflow-hidden rounded-[8px] border border-white bg-white shadow-lift">
                <div className="relative aspect-[1.22]">
                  <Image src={image.src} alt={image.alt} fill loading="eager" sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="p-4 text-sm font-bold text-ink">{image.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionHeading
            eyebrow="Motion Detail"
            title="Real heating equipment details in motion"
            body="Short product videos show the texture of cast aluminum heaters and thermal oil heating control scenes, adding practical visual evidence without turning the site into a showroom."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { src: "/videos/cast-aluminum-heater.mp4", poster: "/assets/heater-products.jpg", title: "Cast aluminum heater detail" },
              { src: "/videos/thermal-oil-heater.mp4", poster: "/assets/workshop-1.jpg", title: "Thermal oil heating control" }
            ].map((video) => (
              <figure key={video.src} className="overflow-hidden rounded-[8px] border border-blue-100 bg-white shadow-lift">
                <div className="relative aspect-[9/12] bg-gradient-to-br from-blue-50 to-white">
                  <video className="h-full w-full object-cover" src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="metadata" />
                </div>
                <figcaption className="p-4 text-sm font-bold text-ink">{video.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Buyer FAQ" title="Useful answers before a project discussion" />
          <div className="grid gap-4">
            {faqItems.slice(0, 4).map((item) => (
              <div key={item.question} className="rounded-[8px] border border-blue-100 bg-white p-5 shadow-lift">
                <div className="flex gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-brand-blue" size={20} />
                  <div>
                    <h3 className="font-bold text-ink">{item.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-steel">{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto rounded-[8px] bg-brand-blue p-8 text-white shadow-lift md:p-12 lg:flex lg:max-w-7xl lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">Project Inquiry</p>
            <h2 className="mt-3 text-3xl font-semibold">Discuss your equipment requirement with Rongdali.</h2>
          </div>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-white px-6 py-4 text-sm font-bold text-brand-blue lg:mt-0">
            Send Inquiry
          </Link>
        </div>
      </section>
    </>
  );
}

