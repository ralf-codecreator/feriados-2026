import type { MetadataRoute } from "next"
import { appliances } from "@/lib/appliances"
import { siteConfig } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/sobre", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/contato", priority: 0.5, changeFrequency: "monthly" as const },
    {
      path: "/politica-de-privacidade",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    { path: "/termos-de-uso", priority: 0.3, changeFrequency: "yearly" as const },
  ].map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  const applianceRoutes = appliances.map((appliance) => ({
    url: `${siteConfig.url}/consumo/${appliance.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...applianceRoutes]
}
