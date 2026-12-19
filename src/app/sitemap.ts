import type { MetadataRoute } from "next";
import { products } from "@/data/products";

const BASE_URL = "https://trove-store-alpha.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/cart", "/wishlist", "/checkout", "/about", "/contact"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}${route}`,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...products.map((product) => ({
      url: `${BASE_URL}/product/${product.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
