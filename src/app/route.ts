import { escapeHtml, renderPage, sponsorLogos } from "@/lib/document";
import { PROJECTS, SITE_FULL_NAME, SITE_TAGLINE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const projects = PROJECTS.filter(p => p.featured).map(p => {
    const title = escapeHtml(p.title);
    const source = p.href ? ` <a href="${p.href}" aria-label="${title} source code">Source code</a>` : "";
    return `<section>
      <h2><a href="/projects#${p.slug}">${title}</a></h2>
      <p>${escapeHtml(p.summary)}</p>
      <p class="now">${escapeHtml(p.progress)}${source}</p>
    </section>`;
  }).join("");

  return renderPage({
    path: "/",
    title: SITE_FULL_NAME,
    description: SITE_TAGLINE,
    intro: [
      "We are a student design team at the University of Waterloo building high-performance software for computationally intensive workloads. We started UWHPC because we were interested in the field and couldn’t find a community for it at Waterloo.",
    ],
    content: `${projects}
      <section class="sponsors" aria-label="Sponsors">
        <p>We’re grateful for the support of our sponsors.</p>
        ${sponsorLogos()}
      </section>`,
    css: `h2 a{text-decoration-color:#444}h2 a:hover{text-decoration-color:currentColor}section+.sponsors{margin-top:136px}@media(max-width:760px){section+.sponsors{margin-top:88px}}`,
  });
}
