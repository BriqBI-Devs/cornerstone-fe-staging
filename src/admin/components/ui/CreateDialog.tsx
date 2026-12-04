import { ArrowRight, Plus, X, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

export interface CreateGroup {
  /** Heading above the choices; leave it out when there is only one group. */
  title?: string;
  options: { id: string; label: string; hint: string; icon: LucideIcon }[];
}

interface CreateDialogProps {
  /** The button's text, also the popup's heading. */
  label: string;
  /** The question under the heading. */
  question: string;
  groups: CreateGroup[];
  onCreate?: (id: string) => void;
}

/** A "Create ..." button; its popup lists what can be created. */
export function CreateDialog({ label, question, groups, onCreate }: CreateDialogProps) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
      // Start on the box itself, so the close button is not ringed before anyone uses the keyboard.
      dialog.current?.focus();
    } else dialog.current?.close();
  }, [open]);

  return (
    <>
      <Button onClick={() => setOpen(true)} aria-haspopup="dialog" className="inline-flex h-10 shrink-0 items-center gap-2 px-4">
        <Plus className="size-4" aria-hidden="true" />
        {label}
      </Button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        tabIndex={-1}
        onClose={() => setOpen(false)}
        // A click on the dimmed area around the box lands on the dialog itself.
        onClick={(event) => event.target === event.currentTarget && setOpen(false)}
        className="m-auto w-[min(580px,calc(100vw-32px))] rounded-2xl bg-white p-0 text-brand-navy outline-none shadow-[0_24px_64px_-16px_rgba(23,35,59,0.35)] backdrop:bg-brand-navy/40"
      >
        <div className="flex items-start justify-between gap-4 px-5 pb-5 pt-6 sm:px-7">
          <div>
            <h2 id={titleId} className="text-xl font-bold tracking-[-0.01em]">
              {label}
            </h2>
            <p className="mt-1 text-[15px] text-admin-muted">{question}</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="-mr-2 -mt-1 grid size-8 shrink-0 place-items-center rounded-full text-admin-muted hover:bg-admin-hover hover:text-brand-navy">
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-admin-line border-t border-admin-line">
          {groups.map(({ title, options }) => (
            <section key={title ?? "all"} className="px-2 py-4 sm:px-3">
              {title && <h3 className="px-3 pb-1.5 text-[13px] font-semibold text-admin-muted sm:px-4">{title}</h3>}
              <ul>
                {options.map(({ id, label, hint, icon: Icon }) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onCreate?.(id);
                      }}
                      className="group flex w-full items-start gap-4 rounded-xl px-3 py-4 sm:px-4 text-left outline-none transition-colors hover:bg-admin-hover focus-visible:bg-admin-hover focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-link"
                    >
                      <Icon className="mt-0.5 size-6 shrink-0 stroke-[1.6] text-admin-muted group-hover:text-brand-navy" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-semibold leading-6">{label}</span>
                        <span className="mt-0.5 block text-sm leading-5 text-admin-muted">{hint}</span>
                      </span>
                      <ArrowRight className="mt-1 size-4 shrink-0 -translate-x-1 opacity-0 transition-[opacity,transform] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </dialog>
    </>
  );
}
