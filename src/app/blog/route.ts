import { renderPage } from "@/lib/document";

export const dynamic = "force-static";

export function GET() {
  return renderPage({
    path: "/blog",
    title: "Blog",
    description: "Project notes from UW High Performance Computing.",
    noindex: true,
    intro: ["We’re preparing our first posts on GPU profiling and our Monte Carlo simulation."],
    content: `<section style="text-align:center"><a href="/projects">Read about our projects</a></section>`,
  });
}
