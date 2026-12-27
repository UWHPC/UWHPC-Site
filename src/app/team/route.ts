import { escapeHtml, renderPage } from "@/lib/document";
import { TEAM, TEAM_GROUPS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const groups = TEAM_GROUPS.map(group => {
    const members = TEAM.filter(m => m.group === group).map(member => {
      const name = escapeHtml(member.name);
      // "Founder" under "Founders" adds nothing, so only distinct roles are shown.
      const role = group === `${member.role}s` ? "" : `<p class="muted">${escapeHtml(member.role)}</p>`;
      const links = [
        ["LinkedIn", member.linkedin],
        ["Portfolio", member.portfolio],
      ].map(([label, href]) => href
        ? `<a href="${escapeHtml(href)}" aria-label="${name}, ${label}">${label}</a>`
        : "").join("");
      return `<li><div><h3>${name}</h3>${role}</div><div class="links">${links}</div></li>`;
    }).join("");
    return members ? `<section><h2>${group}</h2><ul>${members}</ul></section>` : "";
  });

  return renderPage({
    path: "/team",
    title: "Team",
    description: "Meet the students behind UW High Performance Computing.",
    intro: ["We’re based at the Sedra Student Design Centre at the University of Waterloo."],
    content: groups.join(""),
    css: `
ul{list-style:none;margin:0;padding:0}
li{display:flex;justify-content:space-between;gap:4px 24px;padding:10px 0}
h3{font-size:1.0625rem;line-height:1.6;letter-spacing:0}
.muted{font-size:.9375rem}
.links{display:grid;grid-template-columns:repeat(2,72px);gap:20px;text-align:right;font-size:.9375rem;line-height:1.7rem}
.links a{color:#999;text-decoration:none}
.links a:hover{color:#fff;text-decoration:underline #cd393c 1px}
@media(max-width:480px){li{flex-direction:column}.links{grid-template-columns:repeat(2,auto);justify-content:start}}`,
  });
}
