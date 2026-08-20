export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.rongdalimachinery.com";

export function canonicalMetadata(path: string) {
  return {
    alternates: { canonical: path },
    openGraph: { url: new URL(path, siteUrl).toString() }
  };
}
