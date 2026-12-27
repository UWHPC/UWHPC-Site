import { escapeHtml, projectHead, renderPage } from "@/lib/document";
import { figures } from "@/lib/figures";
import { PROJECTS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const work = PROJECTS.map(project => {
    const leads = project.leads?.map(escapeHtml).join(" and ");
    const figure = figures[project.slug];
    return `<section id="${project.slug}">
      ${projectHead(project, escapeHtml(project.title))}
      ${project.subtitle ? `<p class="muted">${escapeHtml(project.subtitle)}</p>` : ""}
      ${figure ? `<figure>${figure[0]}<figcaption>${escapeHtml(figure[1])}</figcaption></figure>` : ""}
      <p>${escapeHtml(project.description)}</p>
      <p class="now">${escapeHtml(project.progress)}</p>
      ${leads ? `<p class="muted">Led by ${leads}</p>` : ""}
    </section>`;
  }).join("");

  return renderPage({
    path: "/projects",
    title: "Projects",
    description: "Explore UWHPC’s projects in GPU computing, simulation and machine learning.",
    intro: ["We build software that makes better use of CPUs and GPUs, from simulating electrons to running neural networks."],
    content: work,
    css: `
section+section{margin-top:128px}
section{scroll-margin-top:40px}
.head:has(+.muted){margin-bottom:4px}
.muted{font-size:.9375rem}
figure{margin:40px 0 36px}
figcaption{margin-top:20px;font-size:.875rem;line-height:1.5;color:#999;text-wrap:pretty}
pre{margin:0;padding:32px;overflow-x:auto;background:#1a1a1a;color:#c8c8c8;font:.875rem/1.7 ui-monospace,Menlo,Consolas,monospace}
code{font:inherit}
svg{display:block;width:100%;fill:none;stroke:#7d7d7d}
svg .r{stroke:#cd393c}
svg .d{stroke-width:5;stroke-linecap:round;stroke:#a8a8a8}
svg .d.r{stroke:#cd393c;stroke-width:7}
svg .o{stroke:#3d3d3d}
@media(max-width:760px){section+section{margin-top:88px}pre{padding:24px 20px;font-size:.8125rem}}`,
  });
}
