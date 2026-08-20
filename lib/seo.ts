export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.rongdalimachinery.com";

export function canonicalMetadata(path: string, image = "/assets/factory-aerial.jpg") {
  const absoluteImage = image.startsWith("http") ? image : new URL(image, siteUrl).toString();
  return {
    alternates: { canonical: path },
    openGraph: { url: new URL(path, siteUrl).toString(), images: [absoluteImage] }
  };
}
