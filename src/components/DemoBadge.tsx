import { useState } from 'react';
import { Close } from '../icons';

export default function DemoBadge() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-xs animate-fadeUp">
      <div className="flex items-start gap-3 rounded-2xl border border-amber-gold/30 bg-agave-950/95 px-4 py-3 text-bone-100 shadow-lift backdrop-blur">
        <span className="mt-0.5 inline-flex h-2 w-2 shrink-0 animate-pulse rounded-full bg-amber-light" />
        <div className="text-xs leading-relaxed">
          <p className="font-semibold tracking-wide text-amber-light">INTERACTIVE PROTOTYPE</p>
          <p className="mt-0.5 text-bone-200/80">
            Built for MexDirect with mock data. Every flow is clickable — no real payments or submissions.
          </p>
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label="Dismiss demo notice"
          className="ml-1 shrink-0 rounded-md p-0.5 text-bone-200/60 transition hover:text-bone-50"
        >
          <Close className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
