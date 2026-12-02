import type { ComponentType } from "react";
import { Navigate, type RouteObject } from "react-router-dom";
import { DEFAULT_ADMIN_PAGE } from "../layouts/sidebar/data";
import { AdminPage } from "../layouts/AdminPage";

/** A page loaded on demand. */
const page = (load: () => Promise<{ default: ComponentType }>) => ({
  lazy: async () => ({ Component: (await load()).default }),
});

/** Everything under /admin: built pages are listed here, any other sitemap page falls through to the placeholder. */
export const adminRoutes: RouteObject = {
  path: "admin",
  lazy: async () => ({ Component: (await import("../layouts/AdminLayout")).AdminLayout }),
  children: [
    { index: true, element: <Navigate to={`/admin/${DEFAULT_ADMIN_PAGE}`} replace /> },

    {
      path: "content",
      element: <AdminPage />,
      children: [
        { path: "content", ...page(() => import("../pages/content/ContentPage")) },
        { path: "categories", ...page(() => import("../pages/content/CategoriesPage")) },
      ],
    },
    {
      path: "alerts",
      element: <AdminPage />,
      children: [{ index: true, ...page(() => import("../pages/alerts/AlertsPage")) }],
    },
    {
      path: "policies-resources",
      element: <AdminPage />,
      children: [{ index: true, ...page(() => import("../pages/policies-resources/CategoriesPage")) }],
    },
    // TODO: Audiences and Newsletters routes are hidden until confirmed; delete them (and their pages) if not confirmed.
    // {
    //   path: "audiences",
    //   element: <AdminPage />,
    //   children: [{ index: true, ...page(() => import("../pages/audiences/AudiencesPage")) }],
    // },
    // {
    //   path: "newsletters",
    //   element: <AdminPage />,
    //   children: [
    //     { path: "newsletters", ...page(() => import("../pages/newsletters/NewslettersPage")) },
    //     { path: "categories", ...page(() => import("../pages/newsletters/CategoriesPage")) },
    //     { path: "templates", ...page(() => import("../pages/newsletters/TemplatesPage")) },
    //   ],
    // },
    {
      path: "polls",
      element: <AdminPage />,
      children: [{ index: true, ...page(() => import("../pages/polls/PollsPage")) }],
    },
    {
      path: "branding",
      element: <AdminPage />,
      children: [
        { path: "logo", ...page(() => import("../pages/branding/LogoPage")) },
        { path: "name-and-tagline", ...page(() => import("../pages/branding/NamePage")) },
        { path: "footer", ...page(() => import("../pages/branding/FooterPage")) },
        { path: "font", ...page(() => import("../pages/branding/FontPage")) },
        { path: "primary-and-link-colors", ...page(() => import("../pages/branding/PrimaryColorsPage")) },
      ],
    },
    {
      path: "home-layout",
      element: <AdminPage />,
      children: [{ index: true, ...page(() => import("../pages/home-layout/HomeLayoutPage")) }],
    },
    {
      path: "apps-and-links",
      element: <AdminPage />,
      children: [
        { path: "apps", ...page(() => import("../pages/apps-and-links/AppsPage")) },
        { path: "links", ...page(() => import("../pages/apps-and-links/LinksPage")) },
      ],
    },
    {
      path: "topics",
      element: <AdminPage />,
      children: [
        { index: true, ...page(() => import("../pages/topics/TopicsPage")) },
        // The same page the site shows for a topic.
        { path: ":topic", ...page(async () => ({ default: (await import("../../pages/topics/TopicPage")).TopicPage })) },
      ],
    },
    {
      path: "users",
      element: <AdminPage />,
      children: [
        { path: "users", ...page(() => import("../pages/users/UsersPage")) },
        { path: "sessions", ...page(() => import("../pages/users/SessionsPage")) },
        { path: "export-history", ...page(() => import("../pages/users/ExportHistoryPage")) },
      ],
    },
    {
      path: "application",
      element: <AdminPage />,
      children: [
        { path: "people", ...page(() => import("../pages/application/PeoplePage")) },
        { path: "pages", ...page(() => import("../pages/application/PageHeadersPage")) },
        { path: "general", ...page(() => import("../pages/application/GeneralPage")) },
      ],
    },

    // Everything else in the sitemap: header plus the "awaiting backend requirements" placeholder.
    { path: ":id", element: <AdminPage /> },
    { path: ":id/:tab", element: <AdminPage /> },
  ],
};
