import Image from "next/image";
import { AnimatedMetric } from "@/components/animated-metric";
import { metrics } from "@/lib/site-data";

export function MotionHero() {
  return (
    <div className="hero-shell relative min-h-[620px] overflow-hidden rounded-[8px] border border-white/80 bg-white shadow-lift">
      <Image
        src="/assets/factory-aerial.jpg"
        alt="Rongdali factory campus"
        fill
        priority
        sizes="(min-width: 1024px) 52vw, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/48 to-blue-100/24" />
      <div className="absolute inset-0 industrial-grid opacity-60" />
      <svg className="absolute inset-x-0 bottom-10 h-56 w-full text-brand-blue/42" viewBox="0 0 900 240" fill="none">
        <path className="line-flow" d="M20 172 C160 48 256 210 402 96 C560 -18 660 178 880 62" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path className="line-flow" d="M40 206 C220 116 298 150 440 124 C612 92 710 148 862 102" stroke="#f08a24" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      </svg>

      <div className="absolute left-5 top-5 rounded-[8px] border border-white/80 bg-white/90 p-5 shadow-lift backdrop-blur reveal-up">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">RDL Systems</p>
        <p className="mt-2 max-w-[238px] text-sm leading-6 text-slate-700">
          Drying, powder separation, dust treatment, and industrial heating equipment from one custom manufacturer.
        </p>
      </div>

      <div className="absolute bottom-5 right-5 grid w-[min(460px,calc(100%-2.5rem))] grid-cols-2 gap-3">
        {metrics.slice(0, 4).map((metric, index) => (
          <div
            key={metric.label}
            className="float-slow rounded-[8px] border border-white/80 bg-white/92 p-4 shadow-lift backdrop-blur"
            style={{ animationDelay: `${index * 0.25}s` }}
          >
            <p className="text-2xl font-black text-brand-blue">
              <AnimatedMetric value={metric.value} />
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">{metric.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
