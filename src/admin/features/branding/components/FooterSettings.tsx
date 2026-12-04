import { useState } from "react";
import { Button } from "@/components/ui/Button";

const inputClass = "rounded-lg border border-admin-line bg-white px-3 text-sm font-normal outline-none focus:border-brand-link";
const addClass = "justify-self-start text-sm font-semibold text-brand-link hover:underline";

const MAX_COLUMNS = 4;
const MAX_LINKS = 6;
const EMPTY_LINK = { label: "", url: "" };

/** The columns the site footer shows today. */
const COLUMNS = [
  { id: 1, heading: "Help",links: [{ label: "Raise a ticket", url: "https://lmdevpartners.sysaidit.com/sysai/ui/#/ui/" }, { label: "Email the intranet team", url: "mailto:intranet@lmdevelopmentpartners.com" }] },
  { id: 2, heading: "Resources",links: [{ label: "Policies + Resources", url: "/policies-resources" }, { label: "Departments", url: "/departments" }, { label: "Favorites", url: "/favorites" }] },
  { id: 3, heading: "Explore",links: [{ label: "News", url: "/news" }, { label: "Company + Culture", url: "/company-culture" }, { label: "Events", url: "/events" }, { label: "People", url: "/people" }] },
];

export function FooterSettings() {
  const [columns, setColumns] = useState(COLUMNS);
  const addColumn = () => setColumns([...columns, { id: Date.now(), heading: "", links: [EMPTY_LINK] }]);
  const addLink = (index: number) => setColumns(columns.map((column, i) => (i === index ? { ...column, links: [...column.links, EMPTY_LINK] } : column)));

  return (
    <form onSubmit={(event) => event.preventDefault()} className="grid gap-5">
      <div className="grid gap-4 rounded-xl border border-admin-line bg-white p-5">
        <label className="grid gap-1.5 text-sm font-semibold">
          Description
          <span className="text-xs font-normal text-admin-muted">Shown under the site name in the footer.</span>
          <textarea
            rows={2}
            defaultValue="The home for everything L+M — news, people, tools, and the work we build together."
            className={`${inputClass} py-2`}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Copyright text
          <span className="text-xs font-normal text-admin-muted">Shown at the bottom left of the footer.</span>
          <input defaultValue="© 2026 L+M Development Partners · Cornerstone intranet" className={`${inputClass} h-10`} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Terms of service link
          <span className="text-xs font-normal text-admin-muted">Opens when someone clicks Terms of service in the footer.</span>
          <input type="url" placeholder="https://" className={`${inputClass} h-10`} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Privacy policy link
          <span className="text-xs font-normal text-admin-muted">Opens when someone clicks Privacy policy in the footer.</span>
          <input type="url" placeholder="https://" className={`${inputClass} h-10`} />
        </label>
      </div>

      <div className="grid gap-4 rounded-xl border border-admin-line bg-white p-5">
        <p className="text-sm font-semibold">
          Link columns <span className="font-normal text-admin-muted">· up to {MAX_COLUMNS} columns, {MAX_LINKS} links each</span>
        </p>
        <div className="grid gap-4 xl:grid-cols-2">
          {columns.map((column, index) => (
            <fieldset key={column.id} aria-label={`Column ${index + 1}`} className="grid content-start gap-3 rounded-lg border border-admin-line p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold">Column {index + 1}</span>
                <button type="button" onClick={() => setColumns(columns.filter((c) => c.id !== column.id))} className="text-xs font-semibold text-admin-danger hover:underline">
                  Remove column
                </button>
              </div>
              <input defaultValue={column.heading} placeholder="Add a heading" aria-label={`Column ${index + 1} heading`} className={`${inputClass} h-10 font-semibold`} />
              {column.links.map((link, linkIndex) => (
                <div key={linkIndex} className="grid gap-2 sm:grid-cols-2">
                  <input defaultValue={link.label} placeholder="Label" aria-label="Link label" className={`${inputClass} h-9 min-w-0`} />
                  <input defaultValue={link.url} placeholder="Link" aria-label="Link address" className={`${inputClass} h-9 min-w-0`} />
                </div>
              ))}
              {column.links.length < MAX_LINKS && (
                <button type="button" onClick={() => addLink(index)} className={addClass}>
                  + Add link
                </button>
              )}
            </fieldset>
          ))}
        </div>
        {columns.length < MAX_COLUMNS && (
          <button type="button" onClick={addColumn} className={addClass}>
            + Add column
          </button>
        )}
      </div>

      <Button type="submit" className="justify-self-end">
        Save
      </Button>
    </form>
  );
}
