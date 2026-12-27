import { gzipSync } from "node:zlib";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import {
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  SPONSORS,
  SPONSOR_TIERS,
  type Project,
  type SponsorTier,
} from "@/lib/site";
import { styles } from "@/lib/styles";

const pages = [
  ["/projects", "Projects"],
  ["/team", "Team"],
  ["/sponsors", "Sponsors"],
  ["/join", "Get involved"],
];

export function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

/** Escapes text and keeps "high-performance" from splitting across lines. */
export function prose(value: string) {
  return escapeHtml(value).replaceAll("high-performance", "high\u2011performance");
}

/** A project heading with its source link alongside, once the source is public. */
export function projectHead(project: Project, heading: string) {
  const source = project.href
    ? `<a href="${project.href}" aria-label="${escapeHtml(project.title)} source code">Source</a>`
    : "";
  return `<div class="head"><h2>${heading}</h2>${source}</div>`;
}

/** Logo size is a sponsorship benefit, so it follows the tier. */
const tierScale: Record<SponsorTier, number> = { Diamond: 1.15, Gold: 1, Silver: 0.8, Bronze: 0.6 };

export function sponsorLogos() {
  const logos = SPONSOR_TIERS.flatMap(tier => SPONSORS.filter(s => s.tier === tier)).map(s =>
    `<a href="${s.href}"><img style="--w:${Math.round(s.displayWidth * tierScale[s.tier])}px" src="${s.logo}" width="${s.logoWidth}" height="${s.logoHeight}" alt="${escapeHtml(s.name)}"></a>`
  ).join("");
  return `<div class="logos">${logos}</div>`;
}

// Vercel Web Analytics. Vercel serves the script, so it is left out of local builds.
const analytics = process.env.VERCEL ? '<script defer src="/_vercel/insights/script.js"></script>' : "";

type Page = {
  path: string;
  title: string;
  description: string;
  intro: string[];
  content: string;
  css?: string;
  noindex?: boolean;
  status?: number;
};

// Use static route handlers to avoid sending a hydration bundle or prefetches.
export function renderPage(page: Page) {
  const nav = pages.map(([path, label]) => {
    const current = path === page.path ? ' aria-current="page"' : "";
    return `<a href="${path}"${current}>${label}</a>`;
  }).join("");
  // Publish the full organization on the homepage and refer to that entity elsewhere.
  const organization = page.path === "/" ? organizationSchema : {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationSchema["@id"],
    name: SITE_NAME,
    url: SITE_URL,
  };
  const schema = JSON.stringify([organization, websiteSchema]).replaceAll("<", "\\u003c");
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = SITE_URL + page.path;

  const html = `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | ${SITE_NAME}</title>
<meta name="description" content="${description}">
<meta name="robots" content="${page.noindex ? "noindex,follow" : "max-image-preview:large"}">
${page.status === 404 ? "" : `<link rel="canonical" href="${url}">`}
<link rel="icon" href="/favicon-96x96.png" sizes="96x96" type="image/png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="${title} | ${SITE_NAME}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE_URL}/preview.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${schema}</script>
<style>${styles}${page.css ?? ""}</style>
</head>
<body>
<header>
  <a class="brand" href="/">UW<span>HPC</span></a>
  <nav aria-label="Main">${nav}</nav>
</header>
<main>
  <div class="intro">
    <h1>${title}</h1>
    ${page.intro.map(text => `<p>${prose(text)}</p>`).join("")}
  </div>
  ${page.content}
</main>
<footer>
  <span>Sedra Student Design Centre, University of Waterloo<br>This page’s text and layout load in <a href="https://endtimes.dev/why-your-website-should-be-under-14kb-in-size/">under 14&nbsp;KB</a>.</span>
  <div>
    <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
    <a href="${SOCIAL_LINKS.github}">GitHub</a>
    <a href="${SOCIAL_LINKS.linkedin}">LinkedIn</a>
    <a href="${SOCIAL_LINKS.discord}">Discord</a>
  </div>
</footer>
${analytics}
</body>
</html>`;
  // The footer makes this claim, so fail the build if a page outgrows it.
  const size = gzipSync(html).length;
  if (size > 14_000) throw new Error(`${page.path} is ${size} bytes compressed, over the 14 KB the footer promises.`);
  return new Response(html, { status: page.status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}
