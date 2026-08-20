import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedArticles } from "@/lib/articles-db";
import { canonicalMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata = {
  title: "News",
  description: "Rongdali news and technical updates for industrial heating, drying, separation, and dust collection equipment.",
  ...canonicalMetadata("/news")
};

export default async function NewsPage() {
  const articles = await getPublishedArticles();

  return (
    <section className="industrial-grid px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="News"
          title="Technical updates from Rongdali"
          titleAs="h1"
          body="Published articles about equipment, projects, and industrial heating applications will appear here with dates and detail links."
          align="center"
        />
        {articles.length === 0 ? (
          <div className="mt-10 rounded-[8px] border border-blue-100 bg-white p-8 text-center shadow-lift">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-blue">No published articles yet</p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-steel">
              Buyers can still contact Rongdali for equipment selection, technical documents, inspection discussion, and custom project requirements.
            </p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-bold text-white">
              Send Inquiry <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <article key={article.slug} className="flex flex-col rounded-[8px] border border-blue-100 bg-white p-6 shadow-lift">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                  <CalendarDays size={15} />
                  {article.published_at
                    ? new Date(article.published_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric"
                      })
                    : "Published"}
                </div>
                <h2 className="mt-4 text-xl font-semibold leading-8 tracking-tight text-ink">
                  <Link href={`/news/${article.slug}`} className="hover:text-brand-blue">
                    {article.title}
                  </Link>
                </h2>
                {article.excerpt && <p className="mt-3 text-sm leading-7 text-steel">{article.excerpt}</p>}
                <Link
                  href={`/news/${article.slug}`}
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-brand-blue hover:text-blue-800"
                >
                  Read Article <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
