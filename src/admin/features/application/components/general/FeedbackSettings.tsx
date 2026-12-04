import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { inputClass } from "./inputClass";

export function FeedbackSettings() {
  return (
    <form onSubmit={(event) => event.preventDefault()} className="content-start overflow-hidden rounded-xl border border-admin-line bg-white">
      <header className="border-b border-admin-line px-5 py-4 sm:px-6">
        <h2 className="text-base font-bold">Feedback section</h2>
        <p className="mt-0.5 text-sm text-admin-muted">Where employees send feedback, story ideas and news.</p>
        <ul aria-label="Appears on" className="mt-3 flex flex-wrap gap-2">
          <li className="rounded-full bg-admin-hover px-2.5 py-1 text-xs font-semibold">Home</li>
        </ul>
      </header>

      <div className="grid gap-5 px-5 py-5 sm:px-6">
        <label className="grid gap-1.5 text-sm font-semibold">
          Title
          <input required defaultValue="Feedback and ideas" className={inputClass} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Description
          <textarea
            required
            rows={4}
            defaultValue="We welcome your feedback about the intranet, as well as any story ideas you might have or news you'd like to share. Need help with something else? Raise a ticket."
            className="w-full rounded-lg border border-admin-line bg-white px-3 py-2 text-sm font-normal leading-relaxed outline-none focus:border-brand-link"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Intranet team email
          <span className="relative block">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-admin-muted" aria-hidden="true" />
            <input
              type="email"
              required
              defaultValue="intranet@lmdevelopmentpartners.com"
              aria-describedby="feedback-email-hint"
              className={`${inputClass} pl-9`}
            />
          </span>
        </label>
        <p id="feedback-email-hint" className="-mt-3.5 text-sm text-admin-muted">
          The "Email the intranet team" button opens a new email to this address.
        </p>
      </div>

      <footer className="flex justify-end border-t border-admin-line bg-admin-soft px-5 py-3 sm:px-6">
        <Button type="submit" className="h-10 px-5">
          Save
        </Button>
      </footer>
    </form>
  );
}
