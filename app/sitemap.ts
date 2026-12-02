import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getProducts } from "@/lib/products";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getProducts(process.env.NEXT_PUBLIC_STORE_ID);
  const now = new Date();

  const pages = ["", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.5,
  }));

  const productPages = products.map((p) => ({
    url: `${SITE.url}/products/${p.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...pages, ...productPages];
}
