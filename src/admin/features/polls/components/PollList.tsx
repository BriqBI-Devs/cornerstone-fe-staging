import { CalendarClock, Plus, Trash2, Users, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { RowMenu } from "@/admin/components/ui/RowMenu";
import { SearchInput } from "@/components/ui/SearchInput";
import { cn } from "@/lib/cn";
import { POLLS, STATUSES } from "../data";

// Each status has a soft badge and a matching dot.
const STATUS_STYLE = {
  Active: { badge: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  Draft: { badge: "bg-admin-hover text-admin-muted", dot: "bg-admin-faint" },
  Expired: { badge: "bg-red-50 text-admin-danger", dot: "bg-admin-danger" },
};

const MAX_QUESTION = 250;
const MAX_OPTIONS = 10;
const fieldClass = "h-10 w-full min-w-0 rounded-lg border border-admin-line bg-white px-3 text-sm font-normal outline-none focus:border-brand-link";

type Poll = {
  question: string;
  status: (typeof STATUSES)[number];
  votes: number;
  when: string;
  options: readonly (readonly [string, number])[];
};

/** The "Create poll" button and its form. A poll can be saved as a draft with just a question; publishing needs two options. */
function CreatePoll({ onCreate }: { onCreate: (poll: Poll) => void }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const dialog = useRef<HTMLDialogElement>(null);
  const questionInput = useRef<HTMLInputElement>(null);
  const filled = options.map((option) => option.trim()).filter(Boolean);
  const repeated = new Set(filled.map((option) => option.toLowerCase())).size < filled.length;
  const canSave = question.trim() !== "" && !repeated;
  const canPublish = canSave && filled.length >= 2;

  const open = () => {
    dialog.current?.showModal();
    questionInput.current?.focus();
  };
  const create = (status: "Active" | "Draft") => {
    onCreate({ question: question.trim(), status, votes: 0, when: status === "Draft" ? "Not published" : "No closing date", options: filled.map((option) => [option, 0] as const) });
    dialog.current?.close();
  };
  const publish = (event: FormEvent) => {
    event.preventDefault();
    if (canPublish) create("Active");
  };

  return (
    <>
      <Button onClick={open} aria-haspopup="dialog" className="h-10 shrink-0 px-4">
        Create poll
      </Button>

      <dialog
        ref={dialog}
        aria-labelledby="create-poll-title"
        onClose={() => {
          setQuestion("");
          setOptions(["", ""]);
        }}
        className="m-auto w-[min(560px,calc(100vw-32px))] rounded-xl bg-white p-0 text-brand-navy shadow-2xl backdrop:bg-brand-navy/50"
      >
        <form onSubmit={publish}>
          <div className="flex items-center justify-between gap-4 border-b border-admin-line px-5 py-4">
            <h2 id="create-poll-title" className="text-lg font-bold">
              Create poll
            </h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-mr-2 grid size-9 place-items-center rounded-lg text-admin-muted hover:bg-admin-hover hover:text-brand-navy">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-6 px-5 py-5">
            <div>
              <label className="grid gap-1.5 text-sm font-semibold">
                <span>
                  Poll question <span className="text-admin-danger" aria-hidden="true">*</span>
                </span>
                <input ref={questionInput} required value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={MAX_QUESTION} placeholder="What would you like to ask?" className={fieldClass} />
              </label>
              <p className="mt-1 text-right text-xs tabular-nums text-admin-muted">
                {question.length}/{MAX_QUESTION}
              </p>
            </div>

            <fieldset className="grid gap-2">
              <legend className="mb-1 text-sm font-semibold">Poll options</legend>
              <p className="mb-1 text-xs text-admin-muted">Add two or more options.</p>
              {options.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    value={option}
                    onChange={(event) => setOptions(options.map((other, i) => (i === index ? event.target.value : other)))}
                    maxLength={100}
                    placeholder={`Option ${index + 1}`}
                    aria-label={`Option ${index + 1}`}
                    className={fieldClass}
                  />
                  {options.length > 2 && (
                    <button type="button" onClick={() => setOptions(options.filter((_, i) => i !== index))} aria-label={`Remove option ${index + 1}`} className="grid size-10 shrink-0 place-items-center rounded-lg text-admin-muted hover:bg-admin-hover hover:text-admin-danger">
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
              {repeated && <p role="alert" className="text-sm text-admin-danger">Each option must be different.</p>}
              {options.length < MAX_OPTIONS && (
                <button type="button" onClick={() => setOptions([...options, ""])} className="inline-flex items-center gap-1.5 justify-self-start py-1 text-sm font-semibold text-brand-link hover:underline">
                  <Plus className="size-4" aria-hidden="true" />
                  Add option
                </button>
              )}
            </fieldset>
          </div>

          <div className="flex justify-end gap-2 border-t border-admin-line bg-admin-soft px-5 py-3">
            <Button type="button" variant="secondary" disabled={!canSave} onClick={() => create("Draft")} className="h-10 px-4 disabled:pointer-events-none disabled:opacity-50">
              Save draft
            </Button>
            <Button type="submit" disabled={!canPublish} className="h-10 px-5 disabled:pointer-events-none disabled:opacity-50">
              Publish
            </Button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export function PollList() {
  const [allPolls, setAllPolls] = useState<readonly Poll[]>(POLLS);
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const polls = allPolls.filter((poll) => (!status || poll.status === status) && poll.question.toLowerCase().includes(query.trim().toLowerCase()));

  // Clear the filters so the new poll is in view.
  const addPoll = (poll: Poll) => {
    setAllPolls([poll, ...allPolls]);
    setStatus("");
    setQuery("");
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Search polls" className="mr-auto w-full max-w-sm border border-admin-line bg-white" />
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          aria-label="Filter by status"
          className="h-10 rounded-lg border border-admin-line bg-white px-3 text-sm outline-none focus:border-brand-link"
        >
          <option value="">All polls</option>
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <CreatePoll onCreate={addPoll} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {polls.map((poll) => {
          const style = STATUS_STYLE[poll.status];
          const highest = Math.max(...poll.options.map(([, percent]) => percent));
          return (
            <article
              key={allPolls.length - allPolls.indexOf(poll)}
              className="flex flex-col rounded-xl border border-admin-line bg-white p-6 transition-[box-shadow,border-color] hover:border-[#d3d8e4] hover:shadow-[0_12px_28px_-18px_rgba(23,35,59,0.35)]"
            >
              <div className="flex items-center justify-between">
                <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide", style.badge)}>
                  <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden="true" />
                  {poll.status}
                </span>
                <RowMenu label={poll.question} />
              </div>

              <h3 className="mt-4 line-clamp-2 min-h-[2.9rem] text-[17px] font-bold leading-snug tracking-[-0.01em]">{poll.question}</h3>

              <ul className="mt-5 grid gap-4">
                {poll.options.map(([label, percent]) => {
                  // The option ahead of the others is the one that stands out; a poll with no votes has none.
                  const leading = poll.votes > 0 && percent === highest;
                  return (
                    <li key={label}>
                      <div className="flex items-baseline justify-between gap-3 text-sm">
                        <span className={leading ? "font-semibold text-brand-navy" : "text-admin-muted"}>{label}</span>
                        <span className={cn("tabular-nums", leading ? "font-bold text-brand-navy" : "font-semibold text-admin-muted")}>{percent}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-admin-hover">
                        <div className={cn("h-full rounded-full", leading ? "bg-brand-accent" : "bg-[#c9d0de]")} style={{ width: `${percent}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between gap-3 border-t border-admin-line pt-4 text-xs text-admin-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="size-3.5" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-brand-navy">{poll.votes}</span> votes
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarClock className="size-3.5" aria-hidden="true" />
                    {poll.when}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {polls.length === 0 && <p className="py-8 text-center text-sm text-admin-muted">No polls match.</p>}
    </div>
  );
}
