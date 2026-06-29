import { Link } from 'react-router-dom';
import PortalShell from './PortalShell';
import ProgressBar from '../../components/ProgressBar';
import { useStore } from '../../state/store';
import { modules, findLesson, moduleOf, allLessons } from '../../data/course';
import { Play, ArrowRight, Check, Layers, Download, Star } from '../../icons';

export default function Dashboard() {
  const { user, progressPct, completedLessons, lastLessonId } = useStore();
  const nextLesson = findLesson(lastLessonId);
  const nextModule = moduleOf(lastLessonId);
  const completedCount = completedLessons.size;
  const firstName = user?.name?.split(' ')[0] ?? 'there';

  return (
    <PortalShell>
      <div className="mx-auto max-w-4xl px-5 py-8 lg:px-10 lg:py-12">
        <div className="animate-fadeUp">
          <span className="eyebrow">Member dashboard</span>
          <h1 className="mt-2 font-serif text-4xl font-light text-agave-900">
            Welcome back, {firstName}.
          </h1>
          <p className="mt-2 text-charcoal/60">
            You've completed {completedCount} of {allLessons.length} lessons. Keep the momentum going.
          </p>
        </div>

        {/* Continue card */}
        {nextLesson && nextModule && (
          <div className="mt-8 overflow-hidden rounded-3xl bg-agave-900 shadow-card">
            <div className="grid gap-6 p-7 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-light">Continue where you left off</span>
                <h2 className="mt-2 font-serif text-2xl text-bone-50">{nextLesson.title}</h2>
                <p className="mt-1 text-sm text-bone-200/65">Module {nextModule.index} · {nextModule.title} · {nextLesson.duration}</p>
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-bone-200/60">
                    <span>Overall progress</span><span className="font-semibold text-amber-light">{progressPct}%</span>
                  </div>
                  <ProgressBar pct={progressPct} className="mt-1.5 bg-agave-700" />
                </div>
              </div>
              <Link to={`/app/lesson/${nextLesson.id}`} className="btn-gold whitespace-nowrap">
                <Play className="h-4 w-4" /> Resume lesson
              </Link>
            </div>
          </div>
        )}

        {/* Stat tiles */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Lessons complete', value: `${completedCount}/${allLessons.length}`, icon: Check },
            { label: 'Modules', value: modules.length, icon: Layers },
            { label: 'Member tier', value: 'Self-Serve', icon: Star },
          ].map((s) => (
            <div key={s.label} className="card flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bone-100 text-agave-700"><s.icon className="h-5 w-5" /></span>
              <div>
                <div className="font-serif text-2xl text-agave-900">{s.value}</div>
                <div className="text-xs text-charcoal/50">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Module progress */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl text-agave-900">Your modules</h3>
            <Link to="/app/curriculum" className="text-sm font-semibold text-terracotta-500 hover:text-terracotta-600">View curriculum →</Link>
          </div>
          <div className="mt-4 space-y-3">
            {modules.map((m) => {
              const done = m.lessons.filter((l) => completedLessons.has(l.id)).length;
              const pct = Math.round((done / m.lessons.length) * 100);
              return (
                <Link key={m.id} to="/app/curriculum" className="card flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-card">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-agave-800 font-serif text-amber-light">{m.index}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="truncate text-sm font-medium text-agave-900">{m.title}</span>
                      <span className="ml-3 shrink-0 text-xs text-charcoal/45">{done}/{m.lessons.length}</span>
                    </div>
                    <ProgressBar pct={pct} className="mt-2" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Resources teaser */}
        <Link to="/app/resources" className="mt-6 flex items-center justify-between rounded-2xl border border-bone-200 bg-bone-50 p-5 transition hover:border-bone-300">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta-500/10 text-terracotta-500"><Download className="h-5 w-5" /></span>
            <div>
              <div className="text-sm font-medium text-agave-900">Member resources</div>
              <div className="text-xs text-charcoal/50">Worksheets, references & guides — ready to download</div>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-charcoal/40" />
        </Link>
      </div>
    </PortalShell>
  );
}
