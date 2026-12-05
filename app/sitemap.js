import { projects } from "@/lib/data/projects";
import { siteUrl } from "@/lib/data/company";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/team",
    "/projects",
    "/gallery",
    "/testimonials",
    "/contact",
    "/quote",
  ].map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
