import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="industrial-grid grid min-h-[70vh] place-items-center px-5 py-16 text-center lg:px-8">
      <div className="max-w-xl rounded-[8px] border border-blue-100 bg-white p-8 shadow-lift">
        <p className="text-sm font-black uppercase tracking-[0.24em] text-brand-orange">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-steel">
          The page may have moved, or the product/article has not been published yet. Return to the product center or send Rongdali an equipment inquiry.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-brand-blue px-5 py-3 text-sm font-bold text-brand-blue">
            <ArrowLeft size={17} /> Home
          </Link>
          <Link href="/contact" className="inline-flex rounded-full bg-brand-blue px-5 py-3 text-sm font-bold text-white">
            Contact Rongdali
          </Link>
        </div>
      </div>
    </section>
  );
}
