import { MetadataRoute } from "next";
import { portfolioProjects } from "@/data/portfolio-data";

const base = "https://confyans.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    return [
        { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
        { url: `${base}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
        { url: `${base}/portfolio`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
        ...portfolioProjects.map((p) => ({
            url: `${base}/portfolio/${p.id}`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.7,
        })),
        { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    ];
}
