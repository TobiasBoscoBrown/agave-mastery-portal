import PortalShell from './PortalShell';
import { resources } from '../../data/course';
import { Download, Doc } from '../../icons';

const kindColor: Record<string, string> = {
  PDF: 'bg-terracotta-500/10 text-terracotta-600',
  Worksheet: 'bg-agave-700/10 text-agave-700',
  Deck: 'bg-amber-gold/15 text-amber-gold',
  Audio: 'bg-charcoal/10 text-charcoal/70',
};

export default function Resources() {
  return (
    <PortalShell>
      <div className="mx-auto max-w-4xl px-5 py-8 lg:px-10 lg:py-12">
        <div className="animate-fadeUp">
          <span className="eyebrow">Member resources</span>
          <h1 className="mt-2 font-serif text-4xl font-light text-agave-900">Downloads & references</h1>
          <p className="mt-2 text-charcoal/60">Keep these forever — built to use on the floor, at the table, and at the source.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {resources.map((r) => (
            <div key={r.id} className="card flex items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-card">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bone-100 text-agave-700"><Doc className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-medium text-agave-900">{r.title}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${kindColor[r.kind]}`}>{r.kind}</span>
                </div>
                <p className="mt-1 text-sm text-charcoal/55">{r.desc}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-charcoal/40">{r.size}</span>
                  <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-500 transition hover:text-terracotta-600">
                    <Download className="h-4 w-4" /> Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-charcoal/40">Demo prototype — downloads are illustrative and do not produce files.</p>
      </div>
    </PortalShell>
  );
}
