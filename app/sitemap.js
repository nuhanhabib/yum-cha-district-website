const url = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap() {
  const pages = [
    { path: "", priority: 1 },
    { path: "/menu", priority: 0.9 },
    { path: "/book", priority: 0.9 },
    { path: "/table", priority: 0.6 },
    { path: "/brands", priority: 0.5 },
  ];
  return pages.map((p) => ({
    url: `${url}${p.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: p.priority,
  }));
}
