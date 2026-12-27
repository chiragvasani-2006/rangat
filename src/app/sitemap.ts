import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/catalog";

function getBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) return raw.replace(/\/+$/, "");
  return "http://localhost:3000";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const staticPaths = [
    "",
    "/packages",
    "/demos",
    "/order",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/refund",
    ...CATEGORIES.map((category) => `/${category}`),
  ];

  return staticPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "" || path === "/packages" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/packages" || path === "/order" ? 0.9 : 0.7,
  }));
}
