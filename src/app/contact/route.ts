import { renderPage } from "@/lib/document";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const rows = [
    ["Email", `mailto:${CONTACT_EMAIL}`, CONTACT_EMAIL],
    ["Discord", SOCIAL_LINKS.discord, "Join our server"],
    ["GitHub", SOCIAL_LINKS.github, "UWHPC"],
    ["LinkedIn", SOCIAL_LINKS.linkedin, "UW HPC"],
    ["Instagram", SOCIAL_LINKS.instagram, "@uw.hpc"],
    ["X", SOCIAL_LINKS.x, "@uw_hpc"],
  ].map(([label, href, text]) => `<dt>${label}</dt><dd><a href="${href}">${text}</a></dd>`).join("");

  return renderPage({
    path: "/contact",
    title: "Contact",
    description: "Contact UWHPC about projects, sponsorship or joining the team.",
    intro: ["Email us about sponsorship or collaboration. If you’re a student interested in joining, introduce yourself on Discord."],
    content: `<section><dl>${rows}</dl></section>`,
    css: `
dl{display:grid;grid-template-columns:auto auto;justify-content:center;gap:16px 72px;margin:0}
dt{color:#999}
dd{margin:0}
@media(max-width:760px){dl{column-gap:40px}}`,
  });
}
