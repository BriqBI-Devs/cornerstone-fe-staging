import { Bell, LayoutGrid, Menu, Search, Settings, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Avatar } from "../components/ui/Avatar";
import { TempNote } from "../components/ui/TempNote";
import { getPersonById } from "../features/people/data";
import { SUBMIT_CASE_URL } from "../features/policies-resources/data";
import { cn } from "../lib/cn";
import { useClickOutside } from "../lib/useClickOutside";
import { useDateAndWeather } from "../lib/useDateAndWeather";
import { AppLauncherPanel } from "./AppLauncherPanel";
import { NotificationsPanel } from "./NotificationsPanel";
import { ProfilePanel } from "./ProfilePanel";

// Until sign-in exists, the signed-in person is fixed: person 8 in the people directory (/people/8).
const CURRENT_USER_ID = 8;

const NAV_ITEMS = [
  { to: "/news", label: "News" },
  { to: "/company-culture", label: "Company + Culture" },
  { to: "/events", label: "Events" },
  { to: "/people", label: "People" },
  { to: "/departments", label: "Departments" },
  { to: "/policies-resources", label: "Policies + Resources" },
];

// Links starting with "/" are pages in this app; anything else opens as an external or mail link.
const FOOTER_COLUMNS = [
  {
    heading: "Help",
    links: [
      { label: "Raise a ticket", href: SUBMIT_CASE_URL },
      { label: "Email the intranet team", href: "mailto:intranet@lmdevelopmentpartners.com" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Policies + Resources", href: "/policies-resources" },
      { label: "Departments", href: "/departments" },
      { label: "Favorites", href: "/favorites" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "News", href: "/news" },
      { label: "Company + Culture", href: "/company-culture" },
      { label: "Events", href: "/events" },
      { label: "People", href: "/people" },
    ],
  },
];

export function PublicLayout() {
  const currentUser = getPersonById(CURRENT_USER_ID)!;
  const dateAndWeather = useDateAndWeather();
  const [appsOpen, setAppsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  // Every page change starts at the top, with the phone menu closed.
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  // Autofocusing the search box pops the keyboard open on phones, so only do it on larger screens.
  const [canAutoFocus] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches);
  const appsRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  useClickOutside(appsRef, () => setAppsOpen(false));
  useClickOutside(notificationsRef, () => setNotificationsOpen(false));
  const profileRef = useRef<HTMLDivElement>(null);
  useClickOutside(profileRef, () => setProfileOpen(false));

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* Everything above the grey line under the greeting stays pinned.
          The whole block is one sticky element whose parent is the root
          column — sticky is bounded by its own parent's box, so the pieces
          cannot be stuck individually from in here. */}
      <header className="bg-surface md:sticky md:top-0 md:z-30">
        {/* Phones: menu button and logo on the left, icons on the right. From sm up there is room for the date and a centred logo. */}
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 pb-2 pt-3 text-[11px] text-brand-navy/65 sm:grid sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:px-8 md:pt-4 md:text-xs">
          <span className="hidden truncate sm:block sm:text-sm">{dateAndWeather}</span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            className="-ml-2 flex h-9 w-9 items-center justify-center text-brand-navy/75 hover:text-brand-navy sm:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/" aria-label="Cornerstone home" className="mr-auto sm:mr-0 sm:justify-self-center">
            <img
              src="/cornerstone-assets/L+m-logo.avif"
              alt="L+M"
              className="h-6 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center justify-end gap-1 md:gap-4">
            <div ref={appsRef} className="relative flex h-9 w-9 items-center justify-center md:h-9 md:w-9">
              <button
                onClick={() => setAppsOpen((open) => !open)}
                aria-label="Apps"
                className="flex h-9 w-9 items-center justify-center text-brand-navy/75 hover:text-brand-navy md:h-9 md:w-9"
              >
                <LayoutGrid className="h-5 w-5" />
              </button>
              {appsOpen && <AppLauncherPanel />}
            </div>
            <div ref={notificationsRef} className="relative flex h-9 w-9 items-center justify-center md:h-9 md:w-9">
              <button
                onClick={() => setNotificationsOpen((open) => !open)}
                aria-label="Notifications"
                className="flex h-9 w-9 items-center justify-center text-brand-navy/75 hover:text-brand-navy md:h-9 md:w-9"
              >
                <Bell className="h-5 w-5" />
              </button>
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-brand-accent md:right-1 md:top-1" />
              {notificationsOpen && <NotificationsPanel />}
            </div>
            {/* Gear before the profile picture: opens the admin dashboard. Shown to everyone until sign-in decides who is an admin. */}
            <div className="relative flex h-9 w-9 items-center justify-center md:h-9 md:w-9">
              <NavLink
                to="/admin"
                aria-label="Admin dashboard"
                title="Admin dashboard"
                className={({ isActive }) =>
                  cn(
                    "flex h-9 w-9 items-center justify-center hover:text-brand-navy md:h-9 md:w-9",
                    isActive ? "text-brand-link" : "text-brand-navy/75",
                  )
                }
              >
                <Settings className="h-5 w-5" />
              </NavLink>
              {/* TEMP: points at the gear while the admin dashboard is new; once closed it stays closed in this browser. */}
              <TempNote
                title="New! Admin panel options"
                storageKey="admin-panel-note-shown"
                arrow="top"
                arrowOffset={235}
                className="absolute right-0 top-full z-20 mt-3 w-[260px] max-w-[calc(100vw-2rem)]"
              />
            </div>
            <div ref={profileRef} className="relative flex h-9 w-9 items-center justify-center md:h-9 md:w-9">
              <button
                onClick={() => setProfileOpen((open) => !open)}
                aria-label="Profile menu"
                aria-haspopup="menu"
                aria-expanded={profileOpen}
                className="flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-link"
              >
                <Avatar name={currentUser.name} src={currentUser.photo} size="md" />
              </button>
              {profileOpen && (
                <ProfilePanel
                  name={currentUser.name}
                  photo={currentUser.photo}
                  profilePath={`/people/${currentUser.id}`}
                  onClose={() => setProfileOpen(false)}
                />
              )}
            </div>
          </div>
        </div>

        {!isHome && (
          <div className="border-b border-border bg-surface px-4 py-3 md:px-8">
            <div className="mx-auto flex max-w-[600px] items-center gap-2 rounded-full bg-surface-subtle px-4 py-2">
              <Search className="h-4 w-4 shrink-0 text-brand-navy/50" />
              <input
                autoFocus={canAutoFocus}
                type="text"
                placeholder="Search Cornerstone — people, files, news..."
                className="w-full bg-transparent text-sm text-brand-navy outline-none placeholder:text-brand-navy/50"
              />
            </div>
          </div>
        )}

        <div className="border-b border-brand-navy px-4 py-3 text-center md:py-6">
          <h1 className="font-serif text-[clamp(1.75rem,9vw,2.25rem)] font-bold tracking-wide text-brand-navy sm:text-4xl md:text-5xl">
            <Link to="/" className="transition-opacity hover:opacity-80">
              CORNERSTONE
            </Link>
          </h1>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-brand-navy/55 md:mt-1 md:text-xs">
            The L+M Daily
          </p>
        </div>

        {/* On phones the links are a drawer opened by the Menu button; from sm up they are always shown in a row. */}
        <div
          // A tap on the dimmed area beside the drawer closes it.
          onClick={(event) => event.target === event.currentTarget && setMenuOpen(false)}
          className={cn(
            "sm:border-b sm:border-border max-sm:fixed max-sm:inset-0 max-sm:z-[60] max-sm:bg-brand-navy/50 max-sm:transition-all",
            !menuOpen && "max-sm:invisible max-sm:opacity-0",
          )}
        >
          <nav
            id="site-nav"
            className={cn(
              "mx-auto flex max-w-[1280px] flex-col sm:flex-row sm:justify-center sm:gap-5 sm:px-4 sm:py-3 md:gap-8 md:px-8",
              "max-sm:mx-0 max-sm:h-full max-sm:w-72 max-sm:max-w-[84vw] max-sm:overflow-y-auto max-sm:bg-surface max-sm:shadow-xl max-sm:transition-transform",
              !menuOpen && "max-sm:-translate-x-full",
            )}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3 sm:hidden">
              <span className="font-serif text-lg font-bold tracking-wide">CORNERSTONE</span>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="-mr-2 flex h-9 w-9 items-center justify-center text-brand-navy/75 hover:text-brand-navy">
                <X className="h-5 w-5" />
              </button>
            </div>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "whitespace-nowrap border-l-4 py-3.5 pl-4 text-xs font-semibold uppercase tracking-wide text-brand-navy sm:border-b-2 sm:border-l-0 sm:pb-1 sm:pl-0 sm:pt-0",
                    isActive ? "border-brand-accent max-sm:bg-surface-subtle" : "border-transparent",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

      </header>

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 md:px-8">
        <Outlet />
      </main>

      <footer className="border-t-2 border-brand-accent bg-brand-navy text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-8 md:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <span className="text-lg font-bold text-brand-accent">Cornerstone</span>
              <p className="mt-2 text-sm text-white/70">
                The home for everything L+M — news, people, tools, and the work
                we build together.
              </p>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-semibold">{col.heading}</h3>
                <ul className="mt-3 space-y-2">
                  {col.links.map(({ label, href }) => (
                    <li key={label}>
                      {href.startsWith("/") ? (
                        <Link to={href} className="text-sm text-white/70 hover:text-white">
                          {label}
                        </Link>
                      ) : (
                        <a
                          href={href}
                          {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                          className="text-sm text-white/70 hover:text-white"
                        >
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
            <span>© 2026 L+M Development Partners · Cornerstone intranet</span>
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-white">
                Terms of service
              </a>
              <a href="#" className="hover:text-white">
                Privacy policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
