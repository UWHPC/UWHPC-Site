export default function NotFound() {
  return (
    <main>
      <div className="intro">
        <h1>Page not found</h1>
        {/* A full page load, because the other routes are plain HTML documents. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/">Return to the homepage</a>
      </div>
    </main>
  );
}
