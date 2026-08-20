import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles-db";
import { getProducts } from "@/lib/products-db";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rongdalimachinery.com";
  const routes = ["/", "/products", "/applications", "/about", "/manufacturing", "/quality", "/projects", "/news", "/faq", "/contact"];
  const products = await getProducts();
  const productRoutes = products.map((product) => `/products/${product.slug}`);
  const articles = await getPublishedArticles();
  const articleRoutes = articles.map((article) => `/news/${article.slug}`);

  return [...routes, ...productRoutes, ...articleRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }));
}
