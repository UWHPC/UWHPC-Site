import { escapeHtml, renderPage } from "@/lib/document";
import { figures } from "@/lib/figures";
import { FOCUS_AREAS, PROJECTS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const work = PROJECTS.map(project => {
    const title = escapeHtml(project.title);
    const leads = project.leads?.map(escapeHtml).join(" and ");
    const figure = figures[project.slug];
    const source = project.href ? ` <a href="${project.href}" aria-label="${title} source code">Source code</a>` : "";
    return `<section id="${project.slug}">
      <h2>${title}</h2>
      ${project.subtitle ? `<p class="muted">${escapeHtml(project.subtitle)}</p>` : ""}
      ${figure ? `<figure>${figure[0]}<figcaption>${escapeHtml(figure[1])}</figcaption></figure>` : ""}
      <p>${escapeHtml(project.description)}</p>
      <p class="now">${escapeHtml(project.progress)}${source}</p>
      <p class="muted">${project.tags.map(escapeHtml).join(", ")}${leads ? `<br>Led by ${leads}` : ""}</p>
    </section>`;
  }).join("");
  const areas = FOCUS_AREAS.map(area =>
    `<details><summary>${area.title}</summary><p>${escapeHtml(area.desc)}</p></details>`
  ).join("");

  return renderPage({
    path: "/projects",
    title: "Projects",
    description: "Explore UWHPC’s projects in GPU computing, simulation and machine learning.",
    intro: ["We study how to split calculations across processors, from simulating electrons to running neural networks."],
    content: `${work}<section><h2>Areas of focus</h2>${areas}</section>`,
    css: `
section+section{margin-top:128px}
section{scroll-margin-top:40px}
h2:has(+.muted){margin-bottom:4px}
.muted{font-size:.9375rem}
figure{margin:40px 0 36px}
figcaption{margin-top:20px;font-size:.875rem;line-height:1.5;color:#999;text-wrap:pretty}
svg{display:block;width:100%;fill:none;stroke:#7d7d7d}
svg .r{stroke:#e5585c}
svg .d{stroke-width:5;stroke-linecap:round;stroke:#a8a8a8}
svg .d.r{stroke:#e5585c;stroke-width:7}
svg .f{fill:#c04a4e;stroke:#c04a4e}
svg .o{stroke:#3d3d3d}
svg text{font-size:13px;fill:#999;stroke:none}
details{padding:9px 0}
summary{cursor:pointer}
summary::marker{color:#999}
details p{margin:8px 0 10px}
@media(max-width:760px){section+section{margin-top:88px}}`,
  });
}
