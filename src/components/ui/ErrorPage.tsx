import { useLocation } from "react-router-dom";

/** Who people write to when this page keeps appearing. Change the address here. */
const SUPPORT_EMAIL = "intranet@lmdevelopmentpartners.com";

/** Full-page message shown when a page crashes or fails to load. The technical details stay in the browser console. */
export function ErrorPage() {
  const { pathname } = useLocation();
  const admin = pathname.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col bg-surface-subtle text-brand-navy">
      <header className="px-6 py-6 md:px-12">
        {/* Plain links here and below: a full load clears whatever broke. */}
        <a href="/" aria-label="Cornerstone home">
          <img src="/cornerstone-assets/L+m-logo.avif" alt="L+M Development Partners" className="h-9 w-auto" />
        </a>
      </header>

      <main role="alert" className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 pb-24 md:px-12">
        <span aria-hidden="true" className="block h-2 w-24 rounded-full bg-brand-accent" />
        <h1 className="mt-8 font-serif text-4xl font-bold tracking-tight md:text-6xl">Something went wrong.</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-brand-navy/70">
          This page couldn’t be shown. Try reloading it. If it keeps happening, let the intranet team know.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" onClick={() => window.location.reload()} className="rounded-md bg-brand-navy px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-navy/90">
            Reload page
          </button>
          <a href={admin ? "/admin" : "/"} className="text-base font-semibold text-brand-link hover:underline">
            {admin ? "Back to admin" : "Back to home"}
          </a>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-base font-semibold text-brand-link hover:underline">
            Email the intranet team
          </a>
        </div>
      </main>

      <footer className="px-6 py-6 text-sm text-brand-navy/55 md:px-12">L+M Development Partners · Cornerstone intranet</footer>
    </div>
  );
}
