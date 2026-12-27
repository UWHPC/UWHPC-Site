import { renderPage } from "@/lib/document";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return renderPage({
    path: "/join",
    title: "Get involved",
    description: "Join UWHPC as a student, sponsor the team, or get in touch about our work.",
    intro: [],
    content: `<section>
      <h2>Students</h2>
      <p>When we recruit, it’s at the start of a term, and we announce it on Discord. You can join the server any time to meet the team and ask questions.</p>
      <p><a href="${SOCIAL_LINKS.discord}">Join our Discord</a></p>
    </section>
    <section>
      <h2>Sponsors</h2>
      <p>If your organization would like to support the team, email us and we’ll send you our sponsorship package.</p>
      <p><a href="mailto:${CONTACT_EMAIL}?subject=Sponsoring%20UWHPC">${CONTACT_EMAIL}</a></p>
    </section>
    <section>
      <h2>Everyone else</h2>
      <p>If you’re curious about our work, start with our <a href="/projects">projects</a> or the code on <a href="${SOCIAL_LINKS.github}">GitHub</a>. For questions or collaboration, <a href="mailto:${CONTACT_EMAIL}">email us</a>.</p>
      <p>We’re also on <a href="${SOCIAL_LINKS.linkedin}">LinkedIn</a>, <a href="${SOCIAL_LINKS.instagram}">Instagram</a> and <a href="${SOCIAL_LINKS.x}">X</a>.</p>
    </section>`,
    css: `h1{margin-bottom:0}`,
  });
}
