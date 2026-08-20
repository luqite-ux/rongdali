import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { getProducts } from "@/lib/products-db";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "Products",
  description: "RDL drying equipment, powder separators, dust collection equipment, ceramic heater bands, cast aluminum heaters, electric heaters, duct heaters, pipeline heaters, and thermal oil furnace heaters from Rongdali.",
  ...canonicalMetadata("/products")
};

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="industrial-grid px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Products"
          title="Industrial equipment organized by production role"
          titleAs="h1"
          body="Explore Rongdali equipment by product family, application condition, and custom project fit. Each product path leads to a project inquiry."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
