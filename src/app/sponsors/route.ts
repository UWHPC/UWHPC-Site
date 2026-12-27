import { escapeHtml, renderPage, sponsorLogos } from "@/lib/document";
import { CONTACT_EMAIL, SPONSORS, SPONSOR_TIERS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const names = new Intl.ListFormat("en-CA");
  const tiers = SPONSOR_TIERS.map(tier => {
    const members = SPONSORS.filter(s => s.tier === tier).map(s => escapeHtml(s.name));
    if (!members.length) return "";
    return `<p>${names.format(members)} ${members.length > 1 ? `are ${tier} sponsors` : `is a ${tier} sponsor`}.</p>`;
  }).join("");

  return renderPage({
    path: "/sponsors",
    title: "Sponsors",
    description: "Meet the organizations supporting UWHPC and learn how to sponsor the team.",
    intro: ["We’re grateful for the support of our sponsors. They help us get the hardware and computing time we need to build and test our software."],
    content: `<section class="sponsors" aria-label="Our sponsors">${sponsorLogos()}<div class="tiers">${tiers}</div></section>
      <section>
        <h2>Become a sponsor</h2>
        <p>If your organization would like to support the team, email us for our sponsorship package. We can walk you through what each tier includes.</p>
        <p><a href="mailto:${CONTACT_EMAIL}?subject=Sponsoring%20UWHPC">${CONTACT_EMAIL}</a></p>
      </section>`,
    css: `
.logos{padding-block:96px}
.tiers{margin-top:24px}
.sponsors .tiers p{margin:0;font-size:.9375rem;color:#999}
section+section{margin-top:112px}
@media(max-width:760px){.logos{padding-block:64px}section+section{margin-top:72px}}`,
  });
}
