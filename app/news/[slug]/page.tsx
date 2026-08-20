import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { getArticleBySlug, getPublishedArticles } from "@/lib/articles-db";
import { canonicalMetadata, siteUrl } from "@/lib/seo";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.excerpt || article.title,
    ...canonicalMetadata(`/news/${slug}`),
    openGraph: {
      title: article.title,
      description: article.excerpt || article.title,
      url: new URL(`/news/${slug}`, siteUrl).toString(),
      images: article.featured_image ? [article.featured_image] : undefined,
      type: "article"
    }
  };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt || article.title,
    datePublished: article.published_at,
    image: article.featured_image,
    author: { "@type": "Organization", name: "Jiangsu Rongdali Machinery Co., Ltd." },
    publisher: { "@type": "Organization", name: "Jiangsu Rongdali Machinery Co., Ltd." }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <section className="industrial-grid px-5 py-14 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link href="/news" className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-blue-800">
            <ArrowLeft size={16} /> Back to News
          </Link>
          <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
            <CalendarDays size={15} />
            {article.published_at
              ? new Date(article.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })
              : "Published"}
          </div>
          <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">{article.title}</h1>
          {article.excerpt && <p className="mt-6 text-lg leading-8 text-steel">{article.excerpt}</p>}
          {article.featured_image && (
            <div className="relative mt-8 aspect-[2.1] overflow-hidden rounded-[8px] border border-white bg-white shadow-lift">
              <Image src={article.featured_image} alt={article.title} fill priority className="object-cover" />
            </div>
          )}
          <article
            className="mt-10 text-base leading-8 text-ink article-content"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[8px] border border-blue-100 bg-white p-6 shadow-lift">
            <p className="text-sm font-bold text-ink">Need project-specific technical support?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-bold text-white"
            >
              Send Inquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
