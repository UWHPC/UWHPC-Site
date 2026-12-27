import { renderPage } from "@/lib/document";
import { SOCIAL_LINKS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return renderPage({
    path: "/join",
    title: "Join UWHPC",
    description: "Join the UWHPC Discord to meet the team and find a project.",
    intro: ["Interested in parallel computing? Join us on Discord to tell us what you’d like to work on and ask when we’re meeting next."],
    content: `<section class="join">
      <p><a href="${SOCIAL_LINKS.discord}">Join our Discord</a></p>
      <p>You can read about our <a href="/projects">projects</a> first. To support the team or work with us on something, <a href="/contact">get in touch</a>.</p>
    </section>`,
    css: `
.intro{padding-bottom:40px}
.join{text-align:center}
.join p{text-wrap:balance}
.join p:first-child{font-size:1.6875rem;letter-spacing:-.02em}
.join p+p{margin-top:72px}`,
  });
}
