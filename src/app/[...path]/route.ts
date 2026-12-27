import { renderPage } from "@/lib/document";

// Catches every URL no other route claims, so 404s share the site's plain HTML template.
export function GET() {
  return renderPage({
    path: "/404",
    status: 404,
    title: "Page not found",
    description: "This page doesn’t exist.",
    noindex: true,
    intro: ["This page doesn’t exist, or it may have moved."],
    content: `<section style="text-align:center"><a href="/">Return to the homepage</a></section>`,
  });
}
