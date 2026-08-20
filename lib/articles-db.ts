import { defaultLocale } from "@/lib/site-data";
import { getSupabaseServerClient } from "@/lib/supabase";

export type ArticleSummary = {
  slug: string;
  title: string;
  excerpt: string;
  published_at: string | null;
  featured_image: string | null;
};

export type ArticleDetail = ArticleSummary & {
  content: string;
};

type ArticleRow = {
  slug: string | null;
  title: string | null;
  title_en: string | null;
  title_i18n: Record<string, string> | null;
  excerpt: string | null;
  excerpt_en: string | null;
  excerpt_i18n: Record<string, string> | null;
  content: string | null;
  content_en: string | null;
  content_i18n: Record<string, string> | null;
  published_at: string | null;
  featured_image: string | null;
};

function localizedText(
  value: Record<string, string> | null | undefined,
  fallback: string | null | undefined,
  legacy: string | null | undefined,
  locale: string
) {
  return (
    value?.[locale] ||
    value?.[defaultLocale] ||
    Object.values(value || {}).find(Boolean) ||
    fallback ||
    legacy ||
    ""
  );
}

function mapSummary(row: ArticleRow): ArticleSummary {
  return {
    slug: row.slug || "",
    title: localizedText(row.title_i18n, row.title_en, row.title, defaultLocale),
    excerpt: localizedText(row.excerpt_i18n, row.excerpt_en, row.excerpt, defaultLocale),
    published_at: row.published_at,
    featured_image: row.featured_image
  };
}

export async function getPublishedArticles(locale = defaultLocale): Promise<ArticleSummary[]> {
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID;
  const supabase = getSupabaseServerClient();
  if (!tenantId || !supabase) return [];

  const { data, error } = await supabase
    .from("articles")
    .select(
      "slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,published_at,featured_image"
    )
    .eq("tenant_id", tenantId)
    .eq("is_published", true)
    .order("published_at", { ascending: false, nullsFirst: false });

  if (error || !data) {
    console.error("[articles-db] list failed:", error?.message);
    return [];
  }

  return (data as ArticleRow[]).map((row) => ({
    ...mapSummary(row),
    title: localizedText(row.title_i18n, row.title_en, row.title, locale),
    excerpt: localizedText(row.excerpt_i18n, row.excerpt_en, row.excerpt, locale)
  }));
}

export async function getArticleBySlug(slug: string, locale = defaultLocale): Promise<ArticleDetail | null> {
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID;
  const supabase = getSupabaseServerClient();
  if (!tenantId || !supabase) return null;

  const { data, error } = await supabase
    .from("articles")
    .select(
      "slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,published_at,featured_image"
    )
    .eq("tenant_id", tenantId)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    if (error) console.error("[articles-db] detail failed:", error.message);
    return null;
  }

  const row = data as ArticleRow;
  return {
    ...mapSummary(row),
    title: localizedText(row.title_i18n, row.title_en, row.title, locale),
    excerpt: localizedText(row.excerpt_i18n, row.excerpt_en, row.excerpt, locale),
    content: localizedText(row.content_i18n, row.content_en, row.content, locale)
  };
}
