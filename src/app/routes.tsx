import { createBrowserRouter } from "react-router-dom";
import { PublicLayout } from "../layouts/PublicLayout";
import { adminRoutes } from "../admin";
import { ErrorPage } from "../components/ui/ErrorPage";
import { NotFound } from "../components/ui/NotFound";
import { CompanyCulturePage } from "../pages/company-culture/CompanyCulturePage";
import { DepartmentsPage } from "../pages/departments/DepartmentsPage";
import { StoryDetailPage } from "../pages/company-culture/StoryDetailPage";
import { EventDetailPage } from "../pages/events/EventDetailPage";
import { EventsPage } from "../pages/events/EventsPage";
import { FavoritesPage } from "../pages/favorites/FavoritesPage";
import { HomePage } from "../pages/home/HomePage";
import { NewsDetailPage } from "../pages/news/NewsDetailPage";
import { NewsPage } from "../pages/news/NewsPage";
import { OrgChartPage } from "../pages/people/OrgChartPage";
import { PeoplePage } from "../pages/people/PeoplePage";
import { PersonProfilePage } from "../pages/people/PersonProfilePage";
import { TopicPage } from "../pages/topics/TopicPage";
import { PoliciesResourcesPage }from "../pages/policies-resources/PoliciesResourcesPage";
import { PolicyCategoryPage } from "../pages/policies-resources/PolicyCategoryPage";

export const router = createBrowserRouter([
  {
    // A crash or a page that fails to load, anywhere in the site or the admin console, shows this instead of raw error text.
    errorElement: <ErrorPage />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { path: "/", element: <HomePage /> },
          { path: "policies-resources", element: <PoliciesResourcesPage /> },
          { path: "policies-resources/:categorySlug", element: <PolicyCategoryPage /> },
          { path: "company-culture", element: <CompanyCulturePage /> },
          { path: "company-culture/:slug", element: <StoryDetailPage /> },
          { path: "events", element: <EventsPage /> },
          { path: "events/:id", element: <EventDetailPage /> },
          { path: "people", element: <PeoplePage /> },
          { path: "people/:id", element: <PersonProfilePage /> },
          { path: "people/:id/org-chart", element: <OrgChartPage /> },
          { path: "news", element: <NewsPage /> },
          { path: "news/:id", element: <NewsDetailPage /> },
          { path: "favorites", element: <FavoritesPage /> },
          { path: "departments", element: <DepartmentsPage /> },
          { path: "topics/:topic", element: <TopicPage /> },
        ],
      },
      // The admin console has its own layout (no employee header or footer) and its own code under src/admin.
      adminRoutes,
      // Anything else: a full-page 404 with no header or footer.
      { path: "*", element: <NotFound /> },
    ],
  },
]);
