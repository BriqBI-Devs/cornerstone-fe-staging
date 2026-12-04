import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { inputClass } from "./inputClass";

/** The raise-a-ticket button shown on the featured Policies + Resources card and the home page. */
const TICKET = { label: "Raise a ticket", url: "https://lmdevpartners.sysaidit.com/sysai/ui/#/ui/" };

export function TicketSettings() {
  const [label, setLabel] = useState(TICKET.label);
  const [url, setUrl] = useState(TICKET.url);
  // Only web addresses can be tried out from here.
  const canTest = /^https?:\/\/\S+$/i.test(url.trim());

  return (
    <form onSubmit={(event) => event.preventDefault()} className="content-start overflow-hidden rounded-xl border border-admin-line bg-white">
      <header className="border-b border-admin-line px-5 py-4 sm:px-6">
        <h2 className="text-base font-bold">Ticket button</h2>
        <p className="mt-0.5 text-sm text-admin-muted">The button employees use to reach the IT help desk.</p>
        <ul aria-label="Appears on" className="mt-3 flex flex-wrap gap-2">
          {["Policies + Resources", "Home feedback section"].map((place) => (
            <li key={place} className="rounded-full bg-admin-hover px-2.5 py-1 text-xs font-semibold">
              {place}
            </li>
          ))}
        </ul>
      </header>

      <div className="grid gap-5 px-5 py-5 sm:px-6">
        <label className="grid gap-1.5 text-sm font-semibold">
          Button label
          <input required maxLength={40} value={label} onChange={(event) => setLabel(event.target.value)} className={inputClass} />
        </label>

        <div className="grid gap-1.5">
          <label className="grid gap-1.5 text-sm font-semibold">
            Link
            <input type="url" required value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://" className={inputClass} />
          </label>
          {canTest && (
            <a href={url.trim()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 justify-self-start text-sm font-semibold text-brand-link hover:underline">
              Test link
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <footer className="flex justify-end border-t border-admin-line bg-admin-soft px-5 py-3 sm:px-6">
        <Button type="submit" className="h-10 px-5">
          Save
        </Button>
      </footer>
    </form>
  );
}
