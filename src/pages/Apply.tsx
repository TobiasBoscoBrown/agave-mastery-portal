import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SiteShell from '../components/SiteShell';
import { offerById, type TierId } from '../data/offers';
import { Check, ArrowRight } from '../icons';

type Answers = {
  company: string;
  name: string;
  email: string;
  stage: string;
  volume: string;
  budget: string;
  timeline: string;
  goals: string;
};

const stageOpts = ['Exploring / pre-launch', 'Early operation (<2 yrs)', 'Established business', 'Multi-location / scaling'];
const volumeOpts = ['Under 500 cases / yr', '500–2,000 cases / yr', '2,000–10,000 cases / yr', '10,000+ cases / yr'];
const budgetOpts = ['$50k–$100k', '$100k–$200k', '$200k–$500k', '$500k+'];
const timelineOpts = ['Immediately', 'Within 1–3 months', '3–6 months', 'Just researching'];

const steps = ['Tier', 'About you', 'Business', 'Goals', 'Review'] as const;

export default function Apply() {
  const [params] = useSearchParams();
  const initialTier = (params.get('tier') as TierId) || 'dwy';
  const [tier, setTier] = useState<TierId>(initialTier === 'dfy' ? 'dfy' : 'dwy');
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [a, setA] = useState<Answers>({
    company: '', name: '', email: '', stage: '', volume: '', budget: '', timeline: '', goals: '',
  });

  const offer = useMemo(() => offerById(tier), [tier]);
  const set = (k: keyof Answers) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setA((p) => ({ ...p, [k]: e.target.value }));

  const canNext = () => {
    if (step === 1) return a.name.trim() && /\S+@\S+\.\S+/.test(a.email) && a.company.trim();
    if (step === 2) return a.stage && a.volume;
    if (step === 3) return a.budget && a.timeline;
    return true;
  };

  if (submitted) {
    return (
      <SiteShell>
        <section className="bg-bone-100 py-24">
          <div className="mx-auto max-w-xl px-5 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-agave-700 text-bone-50">
              <Check className="h-8 w-8" />
            </div>
            <h1 className="mt-7 font-serif text-4xl font-light text-agave-900">Application received.</h1>
            <p className="mt-4 text-charcoal/65">
              Thank you, {a.name.split(' ')[0] || 'there'}. Your interest in the{' '}
              <strong className="text-agave-900">{offer.name}</strong> ({offer.priceLabel}) engagement has been logged.
              Our team will review and be in touch within two business days to schedule a discovery call.
            </p>
            <div className="mt-8 rounded-2xl border border-bone-200 bg-bone-50 p-5 text-left text-sm text-charcoal/60">
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-500">Demo note</p>
              <p className="mt-1">No data was submitted or stored. This confirmation is part of the interactive prototype.</p>
            </div>
            <Link to="/" className="btn-primary mt-8">Back to home <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className="bg-agave-950 py-12">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-light">High-touch engagement</span>
          <h1 className="mt-2 font-serif text-4xl font-light text-bone-50">Apply to work with us.</h1>
          <p className="mt-3 max-w-xl text-bone-200/70">
            Our advisory and partnership tiers are limited and selective. Tell us about your business and goals —
            we review every application personally.
          </p>
        </div>
      </section>

      <section className="bg-bone-100 py-12">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          {/* stepper */}
          <ol className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-2">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                  i < step ? 'bg-agave-700 text-bone-50' : i === step ? 'bg-terracotta-500 text-bone-50' : 'bg-bone-200 text-charcoal/40'
                }`}>{i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}</span>
                <span className={`text-xs font-medium ${i === step ? 'text-agave-900' : 'text-charcoal/40'}`}>{s}</span>
                {i < steps.length - 1 && <span className="hidden h-px w-6 bg-bone-300 sm:block" />}
              </li>
            ))}
          </ol>

          <div className="card p-7">
            {step === 0 && (
              <div className="animate-fadeUp">
                <h2 className="font-serif text-2xl text-agave-900">Which engagement?</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {(['dwy', 'dfy'] as TierId[]).map((t) => {
                    const o = offerById(t);
                    const active = tier === t;
                    return (
                      <button key={t} onClick={() => setTier(t)} className={`rounded-2xl border-2 p-5 text-left transition ${active ? 'border-terracotta-500 bg-terracotta-500/5' : 'border-bone-200 hover:border-bone-300'}`}>
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-lg text-agave-900">{o.priceLabel}</span>
                          {active && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta-500 text-bone-50"><Check className="h-3 w-3" /></span>}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-agave-800">{o.name}</div>
                        <p className="mt-1 text-xs text-charcoal/55">{o.description}</p>
                      </button>
                    );
                  })}
                </div>
                <button onClick={() => setStep(1)} className="btn-primary mt-7 w-full">Continue <ArrowRight className="h-4 w-4" /></button>
              </div>
            )}

            {step === 1 && (
              <div className="animate-fadeUp space-y-4">
                <h2 className="font-serif text-2xl text-agave-900">About you</h2>
                <div><label className="label">Company / brand</label><input className="input" placeholder="Casa del Valle" value={a.company} onChange={set('company')} /></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="label">Your name</label><input className="input" placeholder="Jane Mezcalera" value={a.name} onChange={set('name')} /></div>
                  <div><label className="label">Email</label><input type="email" className="input" placeholder="you@example.com" value={a.email} onChange={set('email')} /></div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fadeUp space-y-5">
                <h2 className="font-serif text-2xl text-agave-900">Your business</h2>
                <Choice label="Business stage" opts={stageOpts} value={a.stage} onPick={(v) => setA((p) => ({ ...p, stage: v }))} />
                <Choice label="Annual volume" opts={volumeOpts} value={a.volume} onPick={(v) => setA((p) => ({ ...p, volume: v }))} />
              </div>
            )}

            {step === 3 && (
              <div className="animate-fadeUp space-y-5">
                <h2 className="font-serif text-2xl text-agave-900">Budget & timeline</h2>
                <Choice label="Investment budget" opts={budgetOpts} value={a.budget} onPick={(v) => setA((p) => ({ ...p, budget: v }))} />
                <Choice label="Timeline" opts={timelineOpts} value={a.timeline} onPick={(v) => setA((p) => ({ ...p, timeline: v }))} />
                <div><label className="label">What are you trying to achieve?</label><textarea className="input min-h-[100px] resize-y" placeholder="Tell us about your goals…" value={a.goals} onChange={set('goals')} /></div>
              </div>
            )}

            {step === 4 && (
              <div className="animate-fadeUp">
                <h2 className="font-serif text-2xl text-agave-900">Review & submit</h2>
                <div className="mt-5 rounded-2xl bg-bone-100 p-5">
                  <div className="flex items-center justify-between border-b border-bone-200 pb-3">
                    <span className="text-sm text-charcoal/55">Engagement</span>
                    <span className="font-serif text-lg text-agave-900">{offer.name} · {offer.priceLabel}</span>
                  </div>
                  <dl className="mt-3 space-y-2.5 text-sm">
                    {[['Company', a.company], ['Name', a.name], ['Email', a.email], ['Stage', a.stage], ['Volume', a.volume], ['Budget', a.budget], ['Timeline', a.timeline]].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4"><dt className="text-charcoal/55">{k}</dt><dd className="text-right font-medium text-agave-900">{v || '—'}</dd></div>
                    ))}
                  </dl>
                </div>
              </div>
            )}

            {/* nav buttons */}
            {step > 0 && (
              <div className="mt-7 flex gap-3">
                <button onClick={() => setStep((s) => s - 1)} className="btn-ghost flex-1">Back</button>
                {step < steps.length - 1 ? (
                  <button onClick={() => canNext() && setStep((s) => s + 1)} disabled={!canNext()} className="btn-primary flex-[2] disabled:opacity-40">
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button onClick={() => setSubmitted(true)} className="btn-primary flex-[2]">Submit application</button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Choice({ label, opts, value, onPick }: { label: string; opts: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="grid gap-2 sm:grid-cols-2">
        {opts.map((o) => (
          <button key={o} onClick={() => onPick(o)} className={`rounded-xl border px-4 py-3 text-left text-sm transition ${value === o ? 'border-terracotta-500 bg-terracotta-500/5 font-medium text-agave-900' : 'border-bone-200 text-charcoal/70 hover:border-bone-300'}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
