import { X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/SearchInput";
import { RowMenu } from "@/admin/components/ui/RowMenu";
import { TOPICS } from "../data";

/** The topics people can add to content. Sample data for now: an added topic is gone after a reload. */
export function TopicList() {
  const [query, setQuery] = useState("");
  const [allTopics, setAllTopics] = useState(TOPICS);
  const [name, setName] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const newTopic = name.trim();
  const exists = allTopics.some((topic) => topic.toLowerCase() === newTopic.toLowerCase());
  const addTopic = (event: FormEvent) => {
    event.preventDefault();
    if (!newTopic || exists) return;
    setAllTopics([newTopic, ...allTopics]);
    setQuery("");
    dialog.current?.close();
  };
  const topics = allTopics.filter((topic) => topic.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Search topics" className="w-full max-w-sm border border-admin-line bg-white" />
        <Button
          onClick={() => {
            dialog.current?.showModal();
            dialog.current?.querySelector("input")?.focus();
          }}
          aria-haspopup="dialog" className="h-10 shrink-0 px-4">
          Add topic
        </Button>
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

      <dialog
        ref={dialog}
        aria-labelledby="add-topic-title"
        onClose={() => setName("")}
        className="m-auto w-[min(480px,calc(100vw-32px))] rounded-xl bg-white p-0 text-brand-navy shadow-2xl backdrop:bg-brand-navy/50"
      >
        <form onSubmit={addTopic}>
          <div className="flex items-center justify-between gap-4 border-b border-admin-line px-5 py-4">
            <h2 id="add-topic-title" className="text-lg font-bold">
              Add topic
            </h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-mr-2 grid size-9 place-items-center rounded-lg text-admin-muted hover:bg-admin-hover hover:text-brand-navy">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="px-5 py-5">
            <label className="grid gap-1.5 text-sm font-semibold">
              Topic name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={60}
                placeholder="e.g. Open enrollment"
                className="h-10 rounded-lg border border-admin-line bg-white px-3 text-sm font-normal outline-none focus:border-brand-link"
              />
            </label>
            {exists && <p role="alert" className="mt-2 text-sm text-admin-danger">This topic already exists.</p>}
          </div>
          <div className="flex justify-end gap-2 border-t border-admin-line bg-admin-soft px-5 py-3">
            <Button type="button" variant="secondary" onClick={() => dialog.current?.close()} className="h-10 px-4">
              Cancel
            </Button>
            <Button type="submit" disabled={!newTopic || exists} className="h-10 px-5 disabled:pointer-events-none disabled:opacity-50">
              Add
            </Button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
