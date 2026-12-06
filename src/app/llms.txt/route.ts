import { SERVICE_PAGES, SITE_URL } from "@/lib/seo";

// A plain-text summary for AI assistants (ChatGPT, Claude, Perplexity, Gemini). It lists what QDelta does and where to read more.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# QDelta Technologies",
    "",
    "> QDelta designs and builds fast, high-converting websites, landing pages, web apps and AI chatbots for businesses across India and worldwide. MSME-registered company (Udyam), registered office in Miryalguda, Telangana, India.",
    "",
    "## Services",
    ...SERVICE_PAGES.map((p) => `- [${p.label}](${SITE_URL}/services/${p.slug}): ${p.metaDescription}`),
    "",
    "## Key pages",
    `- [Home](${SITE_URL}): what QDelta does, portfolio, team and FAQs`,
    `- [All services](${SITE_URL}/services)`,
    `- [Privacy policy](${SITE_URL}/privacy)`,
    `- [Terms](${SITE_URL}/terms)`,
    "",
    "## Contact",
    "- Email: qdelta.in@gmail.com",
    `- Website: ${SITE_URL}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
