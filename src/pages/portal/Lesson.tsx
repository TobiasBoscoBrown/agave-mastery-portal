import { Link, useParams, useNavigate } from 'react-router-dom';
import PortalShell from './PortalShell';
import { useStore } from '../../state/store';
import { findLesson, moduleOf, allLessons } from '../../data/course';
import { Check, Play, ArrowRight, Doc } from '../../icons';

export default function Lesson() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { completedLessons, markComplete, toggleLesson } = useStore();
  const lesson = findLesson(id);
  const mod = moduleOf(id);

  if (!lesson || !mod) {
    return (
      <PortalShell>
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h1 className="font-serif text-3xl text-agave-900">Lesson not found</h1>
          <Link to="/app/curriculum" className="btn-primary mt-6">Back to curriculum</Link>
        </div>
      </PortalShell>
    );
  }

  const isDone = completedLessons.has(lesson.id);
  const idx = allLessons.findIndex((l) => l.id === lesson.id);
  const next = allLessons[idx + 1];

  const onComplete = () => {
    markComplete(lesson.id);
    if (next) navigate(`/app/lesson/${next.id}`);
    else navigate('/app');
  };

  return (
    <PortalShell>
      <div className="mx-auto max-w-3xl px-5 py-8 lg:px-10 lg:py-12">
        <Link to="/app/curriculum" className="text-sm font-medium text-charcoal/50 transition hover:text-agave-800">← Back to curriculum</Link>

        <div className="mt-4 animate-fadeUp">
          <span className="text-xs font-semibold uppercase tracking-wider text-terracotta-500">Module {mod.index} · {mod.title}</span>
          <h1 className="mt-2 font-serif text-3xl font-light text-agave-900 lg:text-4xl">{lesson.title}</h1>
          <p className="mt-2 text-charcoal/60">{lesson.summary} · {lesson.duration}</p>
        </div>

        {/* Video poster */}
        <div className="mt-6 grain relative aspect-video overflow-hidden rounded-3xl shadow-card" style={{ background: 'linear-gradient(150deg,#234A3B,#13261D 70%)' }}>
          <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 60% at 50% 45%, rgba(201,137,47,0.22), transparent 60%)' }} />
          <button className="group absolute inset-0 flex flex-col items-center justify-center" aria-label="Play lesson video (demo)">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-bone-50/95 text-agave-900 shadow-lift transition group-hover:scale-105">
              <Play className="h-8 w-8" />
            </span>
            <span className="mt-4 text-xs uppercase tracking-wider text-bone-100/70">Lesson video · demo poster</span>
          </button>
          <span className="absolute bottom-4 right-4 rounded-full bg-agave-950/70 px-3 py-1 text-xs text-bone-100/80 backdrop-blur">{lesson.duration}</span>
        </div>

        {/* Notes */}
        <div className="mt-8 card p-7">
          <h2 className="flex items-center gap-2 font-serif text-xl text-agave-900"><Doc className="h-5 w-5 text-agave-600" /> Lesson notes</h2>
          <ul className="mt-4 space-y-3">
            {lesson.notes.map((n, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-charcoal/75">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-400" />
                {n}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={() => toggleLesson(lesson.id)}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
              isDone ? 'border border-agave-700 bg-agave-700/5 text-agave-700' : 'border border-bone-300 text-charcoal/60 hover:border-bone-400'
            }`}
          >
            <span className={`flex h-5 w-5 items-center justify-center rounded-full ${isDone ? 'bg-agave-700 text-bone-50' : 'border border-charcoal/30'}`}>
              {isDone && <Check className="h-3 w-3" />}
            </span>
            {isDone ? 'Completed' : 'Mark as complete'}
          </button>

          <button onClick={onComplete} className="btn-primary">
            {next ? 'Complete & next lesson' : 'Complete & finish'} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </PortalShell>
  );
}
