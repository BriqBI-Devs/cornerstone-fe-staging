import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/SearchInput";
import { RowMenu } from "@/admin/components/ui/RowMenu";
import { TOPICS } from "../data";

/** The topics people can add to content. Sample data for now; only the search works. */
export function TopicList() {
  const [query, setQuery] = useState("");
  const topics = TOPICS.filter((topic) => topic.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Search topics" className="w-full max-w-sm border border-admin-line bg-white" />
        <Button className="h-10 shrink-0 px-4">Add topic</Button>
      </div>
      <div className="flex justify-between border-b border-admin-line pb-2 text-xs font-semibold text-admin-muted">
        <span>Topic</span>
        <span>Options</span>
      </div>
      <ul className="divide-y divide-admin-line">
        {topics.map((topic) => (
          <li key={topic} className="flex items-center justify-between gap-3 py-3">
            <Link to={`/admin/topics/${encodeURIComponent(topic)}`} className="min-w-0 break-words rounded-md bg-admin-hover px-2.5 py-1 text-sm hover:text-brand-link hover:underline">
              {topic}
            </Link>
            <RowMenu label={topic} />
          </li>
        ))}
      </ul>
      {topics.length === 0 && <p className="py-8 text-center text-sm text-admin-muted">No topics match your search.</p>}
    </div>
  );
}
