import { Button } from "@/components/ui/Button";

const SLIDE_SECONDS = [3, 5, 7, 10];

export type CarouselValue = { autoplay: boolean; seconds: number };

/** How the story carousels behave. The parent holds the value, so it survives switching between settings. */
export function CarouselSettings({ value, onChange }: { value: CarouselValue; onChange: (value: CarouselValue) => void }) {
  const { autoplay, seconds } = value;
  const setAutoplay = (next: boolean) => onChange({ ...value, autoplay: next });
  const setSeconds = (next: number) => onChange({ ...value, seconds: next });

  return (
    <form onSubmit={(event) => event.preventDefault()} className="content-start overflow-hidden rounded-xl border border-admin-line bg-white">
      <header className="border-b border-admin-line px-5 py-4 sm:px-6">
        <h2 className="text-base font-bold">Carousel</h2>
        <p className="mt-0.5 text-sm text-admin-muted">How the sliding stories behave for everyone.</p>
        <ul aria-label="Applies to" className="mt-3 flex flex-wrap gap-2">
          {["Home", "Company + Culture"].map((page) => (
            <li key={page} className="rounded-full bg-admin-hover px-2.5 py-1 text-xs font-semibold">
              {page}
            </li>
          ))}
        </ul>
      </header>

      <div className="divide-y divide-admin-line px-5 sm:px-6">
        <label className="flex cursor-pointer items-center justify-between gap-6 py-5">
          <span>
            <span className="block text-sm font-semibold">Autoplay</span>
            <span className="mt-0.5 block text-sm text-admin-muted">Move to the next story automatically.</span>
          </span>
          <span className="relative shrink-0">
            <input type="checkbox" role="switch" checked={autoplay} onChange={(event) => setAutoplay(event.target.checked)} className="peer sr-only" />
            <span aria-hidden="true" className="block h-6 w-11 rounded-full bg-[#c9d0de] transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-brand-navy peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-link peer-focus-visible:ring-offset-2" />
          </span>
        </label>

        <fieldset disabled={!autoplay} className="py-5 disabled:opacity-50">
          <legend className="sr-only">Time per slide</legend>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div aria-hidden="true">
              <p className="text-sm font-semibold">Time per slide</p>
              <p className="mt-0.5 text-sm text-admin-muted">How long each story stays on screen.</p>
            </div>
            <div className="grid w-full grid-cols-4 gap-1 rounded-lg bg-admin-hover p-1 sm:w-72">
              {SLIDE_SECONDS.map((option) => (
                <label key={option} className={autoplay ? "cursor-pointer" : "cursor-not-allowed"}>
                  <input type="radio" name="slide-seconds" value={option} checked={seconds === option} onChange={() => setSeconds(option)} aria-label={`${option} seconds`} className="peer sr-only" />
                  <span className="block rounded-md py-1.5 text-center text-sm font-semibold tabular-nums text-admin-muted transition-colors peer-checked:bg-white peer-checked:text-brand-navy peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-brand-link">
                    {option}s
                  </span>
                </label>
              ))}
            </div>
          </div>
        </fieldset>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-admin-line bg-admin-soft px-5 py-3 sm:px-6">
        <p aria-live="polite" className="text-sm text-admin-muted">
          {autoplay ? `Stories change every ${seconds} seconds.` : "Stories change only when a visitor moves them."}
        </p>
        <Button type="submit" className="ml-auto h-10 px-5">
          Save
        </Button>
      </footer>
    </form>
  );
}
