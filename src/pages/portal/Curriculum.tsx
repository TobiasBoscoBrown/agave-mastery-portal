import { Link } from 'react-router-dom';
import PortalShell from './PortalShell';
import ProgressBar from '../../components/ProgressBar';
import { useStore } from '../../state/store';
import { modules, allLessons } from '../../data/course';
import { Check, Play, Lock } from '../../icons';

export default function Curriculum() {
  const { completedLessons, progressPct } = useStore();

  // Determine the first incomplete lesson — everything after it (across modules) is "locked".
  const firstIncompleteIndex = allLessons.findIndex((l) => !completedLessons.has(l.id));
  const unlockedThrough = firstIncompleteIndex === -1 ? allLessons.length - 1 : firstIncompleteIndex;

  return (
    <PortalShell>
      <div className="mx-auto max-w-4xl px-5 py-8 lg:px-10 lg:py-12">
        <div className="animate-fadeUp">
          <span className="eyebrow">The curriculum</span>
          <h1 className="mt-2 font-serif text-4xl font-light text-agave-900">Agave Mastery</h1>
          <p className="mt-2 text-charcoal/60">Five modules · {allLessons.length} lessons · learn at your own pace.</p>
          <div className="mt-5 max-w-md">
            <div className="flex items-center justify-between text-xs text-charcoal/55"><span>Overall progress</span><span className="font-semibold text-agave-700">{progressPct}%</span></div>
            <ProgressBar pct={progressPct} className="mt-1.5" />
          </div>
        </div>

        <div className="mt-9 space-y-6">
          {modules.map((m) => {
            const done = m.lessons.filter((l) => completedLessons.has(l.id)).length;
            return (
              <div key={m.id} className="card overflow-hidden">
                <div className="flex items-center gap-4 border-b border-bone-200 bg-bone-50 px-6 py-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-agave-800 font-serif text-lg text-amber-light">{m.index}</span>
                  <div className="flex-1">
                    <h2 className="font-serif text-lg text-agave-900">{m.title}</h2>
                    <p className="text-xs text-charcoal/50">{m.subtitle}</p>
                  </div>
                  <span className="rounded-full bg-bone-100 px-3 py-1 text-xs font-medium text-charcoal/55">{done}/{m.lessons.length} done</span>
                </div>
                <ul className="divide-y divide-bone-200">
                  {m.lessons.map((l) => {
                    const idx = allLessons.findIndex((x) => x.id === l.id);
                    const isDone = completedLessons.has(l.id);
                    const isLocked = idx > unlockedThrough;
                    const inner = (
                      <div className={`flex items-center gap-4 px-6 py-4 transition ${isLocked ? 'opacity-55' : 'hover:bg-bone-50'}`}>
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${isDone ? 'bg-agave-700 text-bone-50' : isLocked ? 'bg-bone-200 text-charcoal/40' : 'bg-terracotta-500/10 text-terracotta-500'}`}>
                          {isDone ? <Check className="h-4 w-4" /> : isLocked ? <Lock className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-medium text-agave-900">{l.title}</div>
                          <div className="truncate text-xs text-charcoal/45">{l.summary}</div>
                        </div>
                        <span className="shrink-0 text-xs text-charcoal/40">{l.duration}</span>
                        {isDone && <span className="hidden shrink-0 rounded-full bg-agave-700/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-agave-700 sm:block">Completed</span>}
                      </div>
                    );
                    return (
                      <li key={l.id}>
                        {isLocked ? <div className="cursor-not-allowed">{inner}</div> : <Link to={`/app/lesson/${l.id}`}>{inner}</Link>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </PortalShell>
  );
}
