import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "News",
  description: "Rongdali news and technical updates. New published articles will appear here after backend publishing is connected."
};

export default function NewsPage() {
  return (
    <section className="industrial-grid px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="News"
          title="Technical updates will appear here after publishing"
          titleAs="h1"
          body="Rongdali has not published English news items for this launch preview. Once articles are published from the admin system, this page is reserved for dated news cards and article detail links."
          align="center"
        />
        <div className="mt-10 rounded-[8px] border border-blue-100 bg-white p-8 text-center shadow-lift">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-blue">No published articles yet</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-steel">
            Buyers can still contact Rongdali for equipment selection, technical documents, inspection discussion, and custom project requirements.
          </p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-bold text-white">
            Send Inquiry <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
