import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { featuredStories, storyHref } from "../../features/company-culture/data";
import { EVENTS } from "../../features/events/data";
import { NEWS_ITEMS, newsHref } from "../../features/news/data";

/** Static sample list, the same for every topic: a few stories, news items and events. */
const ITEMS = [
  ...featuredStories.slice(0, 2).map((story) => ({ ...story, kind: "Company + Culture", href: storyHref(story) })),
  ...NEWS_ITEMS.slice(0, 2).map((news) => ({ ...news, kind: "News", href: newsHref(news) })),
  ...EVENTS.slice(0, 2).map((event) => ({ ...event, kind: "Event", href: `/events/${event.id}` })),
];

/** The page a topic opens, on the site and in the admin console. */
export function TopicPage() {
  const { topic } = useParams();
  const navigate = useNavigate();

  return (
    <div className="text-brand-navy">
      <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-link hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back
      </button>
      <h1 className="mt-3 break-words text-xl font-bold">Topic: {topic}</h1>
      <p className="mt-1 border-b border-border pb-4 text-sm text-brand-navy/60">{ITEMS.length} items</p>
      <ul className="divide-y divide-border">
        {ITEMS.map((item) => (
          <li key={item.href}>
            <Link to={item.href} className="group flex items-center gap-4 py-4">
              <img src={item.image} alt="" loading="lazy" className="h-[72px] w-24 shrink-0 rounded-md bg-surface-subtle object-cover" />
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-snug group-hover:text-brand-link">{item.title}</h2>
                <p className="mt-1 text-xs text-brand-navy/55">{item.kind}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
