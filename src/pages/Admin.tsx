import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import ProgressBar from '../components/ProgressBar';
import RevenueChart from '../components/RevenueChart';
import { members, applications, revenue, contentManager } from '../data/admin';
import { Users, Inbox, Chart, Layers } from '../icons';

const tierBadge: Record<string, string> = {
  'Self-Serve': 'bg-agave-700/10 text-agave-700',
  'Done-With-You': 'bg-terracotta-500/10 text-terracotta-600',
  'Done-For-You': 'bg-amber-gold/15 text-amber-gold',
};
const statusBadge: Record<string, string> = {
  New: 'bg-terracotta-500/12 text-terracotta-600',
  Reviewing: 'bg-amber-gold/15 text-amber-gold',
  Accepted: 'bg-agave-700/12 text-agave-700',
};

export default function Admin() {
  const [content, setContent] = useState(contentManager);
  const toggle = (i: number) =>
    setContent((c) => c.map((x, idx) => (idx === i ? { ...x, published: !x.published } : x)));

  const kpis = [
    { label: 'Total revenue', value: `$${(revenue.total / 1000).toFixed(0)}k`, sub: 'last 8 months', icon: Chart },
    { label: 'Active members', value: revenue.members, sub: `${revenue.enrollments} enrollments`, icon: Users },
    { label: 'Monthly recurring', value: `$${(revenue.mrr / 1000).toFixed(1)}k`, sub: 'self-serve + retained', icon: Chart },
    { label: 'Open applications', value: applications.filter((a) => a.status !== 'Accepted').length, sub: 'in pipeline', icon: Inbox },
  ];

  return (
    <div className="min-h-screen bg-bone-100">
      <header className="border-b border-bone-200 bg-agave-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-4">
            <Logo dark />
            <span className="hidden rounded-full bg-bone-50/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-light sm:block">Admin</span>
          </div>
          <Link to="/" className="text-sm font-medium text-bone-200/60 transition hover:text-bone-50">← Back to site</Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-10">
        <div className="animate-fadeUp">
          <h1 className="font-serif text-3xl font-light text-agave-900">Operator dashboard</h1>
          <p className="mt-1 text-sm text-charcoal/55">A lightweight back-office for managing the program after handoff.</p>
        </div>

        {/* KPIs */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-charcoal/45">{k.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-bone-100 text-agave-700"><k.icon className="h-4 w-4" /></span>
              </div>
              <div className="mt-3 font-serif text-3xl font-light text-agave-900">{k.value}</div>
              <div className="mt-0.5 text-xs text-charcoal/45">{k.sub}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Revenue chart */}
          <div className="card p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl text-agave-900">Revenue snapshot</h2>
                <p className="text-xs text-charcoal/45">Monthly bookings ($k), trailing 8 months</p>
              </div>
              <span className="rounded-full bg-agave-700/10 px-3 py-1 text-xs font-semibold text-agave-700">▲ 18% MoM</span>
            </div>
            <div className="mt-4"><RevenueChart /></div>
          </div>

          {/* Applications inbox */}
          <div className="card flex flex-col p-6">
            <h2 className="flex items-center gap-2 font-serif text-xl text-agave-900"><Inbox className="h-5 w-5 text-agave-600" /> Applications</h2>
            <div className="mt-4 space-y-3 overflow-y-auto">
              {applications.map((ap) => (
                <div key={ap.company} className="rounded-2xl border border-bone-200 p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-agave-900">{ap.company}</div>
                      <div className="truncate text-xs text-charcoal/50">{ap.contact} · {ap.budget}</div>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${statusBadge[ap.status]}`}>{ap.status}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-charcoal/40">
                    <span className={`rounded-full px-2 py-0.5 font-medium ${tierBadge[ap.tier]}`}>{ap.tier}</span>
                    <span>{ap.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Members table */}
          <div className="card overflow-hidden lg:col-span-2">
            <div className="flex items-center gap-2 border-b border-bone-200 px-6 py-4">
              <Users className="h-5 w-5 text-agave-600" />
              <h2 className="font-serif text-xl text-agave-900">Members</h2>
              <span className="ml-auto text-xs text-charcoal/40">{members.length} shown</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-bone-200 text-xs uppercase tracking-wider text-charcoal/40">
                    <th className="px-6 py-3 font-medium">Member</th>
                    <th className="px-4 py-3 font-medium">Tier</th>
                    <th className="px-4 py-3 font-medium">Progress</th>
                    <th className="px-6 py-3 font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-bone-100">
                  {members.map((m) => (
                    <tr key={m.email} className="transition hover:bg-bone-50">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-agave-800 text-xs font-semibold text-bone-50">{m.name.charAt(0)}</span>
                          <div>
                            <div className="font-medium text-agave-900">{m.name}</div>
                            <div className="text-xs text-charcoal/45">{m.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${tierBadge[m.tier]}`}>{m.tier}</span></td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-20"><ProgressBar pct={m.progress} /></div>
                          <span className="text-xs text-charcoal/50">{m.progress}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-xs text-charcoal/50">{m.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Content manager */}
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-serif text-xl text-agave-900"><Layers className="h-5 w-5 text-agave-600" /> Content manager</h2>
            <p className="mt-1 text-xs text-charcoal/45">Toggle module visibility (UI only).</p>
            <div className="mt-4 space-y-2.5">
              {content.map((c, i) => (
                <div key={c.module} className="flex items-center gap-3 rounded-xl border border-bone-200 p-3">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-agave-900">{c.module}</div>
                    <div className="text-xs text-charcoal/45">{c.lessons} lessons</div>
                  </div>
                  <button
                    onClick={() => toggle(i)}
                    role="switch"
                    aria-checked={c.published}
                    aria-label={`Toggle ${c.module}`}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${c.published ? 'bg-agave-700' : 'bg-bone-300'}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${c.published ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-charcoal/40">Changes are local to this prototype.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
