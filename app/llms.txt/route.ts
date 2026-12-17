import { company } from "@/lib/content";
import { articles } from "@/lib/insights";
import { productPages, solutionPages } from "@/lib/pages";
import { siteUrl } from "@/lib/seo";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI search tools.
// Built from the same data as the pages and the sitemap, so new articles appear here on the next build.
export const dynamic = "force-static";

export function GET() {
  const latest = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  const lines = [
    `# ${company.name} (${company.short})`,
    "",
    `> ${company.identity} contractor in Sharjah, UAE, established ${company.established}, part of ${company.group}. Pipeline pre-commissioning, chilled water flushing for district cooling, hydrotesting, chemical cleaning and passivation, water and wastewater systems, and flushing and filtration equipment for rent across the UAE.`,
    "",
    `- Office: ${company.location.join(", ")}`,
    `- Phone: ${company.phone}`,
    `- Email: ${company.email}`,
    "",
    "## Solutions",
    "",
    ...solutionPages.map((p) => `- [${p.title.replace(/\.$/, "")}](${siteUrl}/solutions/${p.slug}): ${p.metaDescription}`),
    "",
    "## Products",
    "",
    ...productPages.map((p) => `- [${p.title.replace(/\.$/, "")}](${siteUrl}/products/${p.slug}): ${p.metaDescription}`),
    "",
    "## Insights",
    "",
    ...latest.map((a) => `- [${a.title.replace(/\.$/, "")}](${siteUrl}/insights/${a.slug}): ${a.metaDescription}`),
    "",
    "## Company",
    "",
    `- [About](${siteUrl}/about)`,
    `- [Projects](${siteUrl}/projects)`,
    `- [Resources](${siteUrl}/resources)`,
    `- [Contact](${siteUrl}/contact)`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
