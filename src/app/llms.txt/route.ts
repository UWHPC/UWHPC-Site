import {
  CONTACT_EMAIL,
  PROJECTS,
  SEDRA_URL,
  SITE_ABOUT,
  SITE_FULL_NAME,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  SPONSORS,
  TEAM,
} from "@/lib/site";

/**
 * Serves /llms.txt — a plain-text summary of the site aimed at LLM crawlers.
 *
 * Generated from the same constants as the JSON-LD and the rendered pages, so
 * it cannot drift out of sync with them. Adding a team member or project in
 * site.ts updates this file automatically.
 *
 * Note that llms.txt is a proposed convention rather than a ratified standard.
 * It costs little and is ignored harmlessly by anything that does not read it.
 */

export const dynamic = "force-static";

function body(): string {
  const wrapped = SITE_ABOUT.match(/.{1,72}(\s|$)/g) ?? [SITE_ABOUT];

  return [
    `# ${SITE_NAME}`,
    "",
    ...wrapped.map((line) => `> ${line.trim()}`),
    "",
    `${SITE_NAME} is the ${SITE_FULL_NAME} student design team at the`,
    `University of Waterloo. Canonical site: ${SITE_URL}`,
    "",
    "## Projects",
    "",
    ...PROJECTS.map((p) =>
      [
        `- **${p.title}**${p.subtitle ? `: ${p.subtitle}` : ""}`,
        ...(p.leads ? [`  Leads: ${p.leads.join(", ")}`] : []),
        `  ${p.description} ${p.progress}`,
        ...(p.href ? [`  Source: ${p.href}`] : []),
      ].join("\n")
    ),
    "",
    "## Team",
    "",
    ...TEAM.map((m) => `- ${m.name} — ${m.role}`),
    "",
    "## Sponsors",
    "",
    ...SPONSORS.map((s) => `- ${s.name} — ${s.tier} Sponsor`),
    "",
    "## Pages",
    "",
    `- Projects: ${SITE_URL}/projects`,
    `- Team: ${SITE_URL}/team`,
    `- Sponsors: ${SITE_URL}/sponsors`,
    `- Join, sponsor or contact the team: ${SITE_URL}/join`,
    "",
    "## Elsewhere",
    "",
    `- UW Sedra Student Design Centre directory entry: ${SEDRA_URL}`,
    `- GitHub: ${SOCIAL_LINKS.github}`,
    `- LinkedIn: ${SOCIAL_LINKS.linkedin}`,
    `- Instagram: ${SOCIAL_LINKS.instagram}`,
    `- X: ${SOCIAL_LINKS.x}`,
    `- Discord: ${SOCIAL_LINKS.discord}`,
    `- Email: ${CONTACT_EMAIL}`,
    "",
  ].join("\n");
}

export function GET() {
  return new Response(body(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
