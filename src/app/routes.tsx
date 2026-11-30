import { createBrowserRouter } from "react-router-dom";
import { PublicLayout } from "../layouts/PublicLayout";
import { adminRoutes } from "../admin";
import { NotFound } from "../components/ui/NotFound";
import { ComingSoonPage } from "../pages/coming-soon/ComingSoonPage";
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

const COMING_SOON_ROUTES: { path: string; title: string }[] = [
  { path: "documents", title: "Documents" },
];

export const router = createBrowserRouter([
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
      ...COMING_SOON_ROUTES.map((route) => ({
        path: `/${route.path}`,
        element: <ComingSoonPage title={route.title} />,
      })),
    ],
  },
  // The admin console has its own layout (no employee header or footer) and its own code under src/admin.
  adminRoutes,
  // Anything else: a full-page 404 with no header or footer.
  { path: "*", element: <NotFound /> },
]);
