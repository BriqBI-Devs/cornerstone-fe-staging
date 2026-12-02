import { Megaphone, X } from "lucide-react";
import { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useTileEditing } from "./tile-editor/useTileEditing";

export function ManagerNotices() {
  const [dismissed, setDismissed] = useState(false);
  const { editing } = useTileEditing();
  // Dismissed: employees see nothing (the card takes no space), but the layout editor shows a placeholder so admins can still find it.
  if (dismissed) {
    return editing ? (
      <div className="rounded-card border-2 border-dashed border-brand-navy/20 bg-surface-subtle px-5 py-4 text-sm text-brand-navy/60">
        <p className="font-semibold text-brand-navy">Alerts</p>
        <p className="mt-0.5">No alerts yet. Only visible while editing the layout.</p>
      </div>
    ) : null;
  }

  return (
    <Card className="flex items-center gap-3 border-l-4 border-l-brand-accent bg-brand-accent/10">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-brand-accent/15 text-brand-accent">
        <Megaphone className="h-4 w-4" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-brand-navy">Manager’s Corner</h2>
          <Badge variant="accent">Managers only</Badge>
        </div>
        <p className="mt-1 text-sm text-brand-navy/75">
          Q3 headcount review starts next week — check your inbox for the prep deck.
        </p>
      </div>

      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="shrink-0 rounded p-1 text-brand-navy/50 hover:bg-white/60 hover:text-brand-navy"
      >
        <X className="h-4 w-4" />
      </button>
    </Card>
  );
}
