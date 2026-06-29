import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { offerById } from '../data/offers';
import { useStore } from '../state/store';
import { Check, ArrowRight, Shield, Lock } from '../icons';

const offer = offerById('self');
const steps = ['Contact', 'Payment', 'Confirm'] as const;

export default function Checkout() {
  const navigate = useNavigate();
  const { login } = useStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    card: '',
    exp: '',
    cvc: '',
    zip: '',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const contactValid = form.name.trim() && /\S+@\S+\.\S+/.test(form.email);

  const complete = () => {
    login(form.email, form.name || undefined, 'self');
    navigate('/app');
  };

  const tax = Math.round(offer.price * 0.0);
  const total = offer.price + tax;

  return (
    <div className="min-h-screen bg-bone-100">
      <header className="border-b border-bone-200 bg-bone-50">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 lg:px-8">
          <Logo />
          <Link to="/" className="text-sm font-medium text-charcoal/50 transition hover:text-agave-800">
            ← Back to site
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-10 lg:grid-cols-[1fr_360px] lg:px-8 lg:py-14">
        {/* LEFT: steps */}
        <div>
          {/* Stepper */}
          <ol className="mb-8 flex items-center gap-2">
            {steps.map((s, i) => (
              <li key={s} className="flex flex-1 items-center gap-2">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition ${
                    i < step
                      ? 'bg-agave-700 text-bone-50'
                      : i === step
                        ? 'bg-terracotta-500 text-bone-50'
                        : 'bg-bone-200 text-charcoal/40'
                  }`}
                >
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className={`text-sm font-medium ${i === step ? 'text-agave-900' : 'text-charcoal/40'}`}>{s}</span>
                {i < steps.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-bone-300 sm:block" />}
              </li>
            ))}
          </ol>

          <div className="card p-7">
            {step === 0 && (
              <div className="animate-fadeUp">
                <h2 className="font-serif text-2xl text-agave-900">Your details</h2>
                <p className="mt-1 text-sm text-charcoal/55">Where should we send your access?</p>
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="label" htmlFor="name">Full name</label>
                    <input id="name" className="input" placeholder="Jane Mezcalera" value={form.name} onChange={set('name')} />
                  </div>
                  <div>
                    <label className="label" htmlFor="email">Email address</label>
                    <input id="email" type="email" className="input" placeholder="you@example.com" value={form.email} onChange={set('email')} />
                  </div>
                </div>
                <button
                  disabled={!contactValid}
                  onClick={() => setStep(1)}
                  className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continue to payment <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="animate-fadeUp">
                <h2 className="font-serif text-2xl text-agave-900">Payment</h2>
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-gold/30 bg-amber-gold/10 px-4 py-3 text-xs text-charcoal/70">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-gold" />
                  <p>
                    <strong className="text-charcoal">Demo only — no real payment is processed.</strong> Use the test
                    card <code className="rounded bg-bone-200 px-1 font-mono">4242 4242 4242 4242</code>. No data is collected or sent anywhere.
                  </p>
                </div>
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="label" htmlFor="card">Card number</label>
                    <input id="card" inputMode="numeric" className="input font-mono" placeholder="4242 4242 4242 4242" value={form.card} onChange={set('card')} />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="label" htmlFor="exp">Expiry</label>
                      <input id="exp" className="input font-mono" placeholder="12 / 28" value={form.exp} onChange={set('exp')} />
                    </div>
                    <div>
                      <label className="label" htmlFor="cvc">CVC</label>
                      <input id="cvc" className="input font-mono" placeholder="123" value={form.cvc} onChange={set('cvc')} />
                    </div>
                    <div>
                      <label className="label" htmlFor="zip">ZIP</label>
                      <input id="zip" className="input font-mono" placeholder="92028" value={form.zip} onChange={set('zip')} />
                    </div>
                  </div>
                </div>
                <div className="mt-7 flex gap-3">
                  <button onClick={() => setStep(0)} className="btn-ghost flex-1">Back</button>
                  <button onClick={() => setStep(2)} className="btn-primary flex-[2]">
                    Review order <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fadeUp">
                <h2 className="font-serif text-2xl text-agave-900">Confirm enrollment</h2>
                <p className="mt-1 text-sm text-charcoal/55">Review and complete — you'll be taken straight into the portal.</p>
                <dl className="mt-6 space-y-3 rounded-2xl bg-bone-100 p-5 text-sm">
                  <div className="flex justify-between"><dt className="text-charcoal/55">Name</dt><dd className="font-medium text-agave-900">{form.name || '—'}</dd></div>
                  <div className="flex justify-between"><dt className="text-charcoal/55">Email</dt><dd className="font-medium text-agave-900">{form.email || '—'}</dd></div>
                  <div className="flex justify-between"><dt className="text-charcoal/55">Card</dt><dd className="font-mono text-agave-900">•••• {(form.card.replace(/\s/g, '').slice(-4)) || '4242'}</dd></div>
                  <div className="flex justify-between"><dt className="text-charcoal/55">Program</dt><dd className="font-medium text-agave-900">{offer.name}</dd></div>
                </dl>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-ghost flex-1">Back</button>
                  <button onClick={complete} className="btn-primary flex-[2]">
                    Complete enrollment · {offer.priceLabel}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: order summary */}
        <aside className="lg:sticky lg:top-10 lg:self-start">
          <div className="card overflow-hidden">
            <div className="bg-agave-900 p-6 text-bone-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-light">Order summary</span>
              <h3 className="mt-2 font-serif text-xl text-bone-50">{offer.name}</h3>
              <p className="mt-1 text-sm text-bone-200/70">{offer.tagline}</p>
            </div>
            <div className="p-6">
              <ul className="space-y-2.5">
                {offer.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-charcoal/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-agave-600" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2 border-t border-bone-200 pt-5 text-sm">
                <div className="flex justify-between text-charcoal/60"><span>Subtotal</span><span>{offer.priceLabel}</span></div>
                <div className="flex justify-between text-charcoal/60"><span>Tax</span><span>${tax.toLocaleString()}</span></div>
                <div className="flex justify-between pt-2 text-base font-semibold text-agave-900"><span>Total due</span><span>${total.toLocaleString()}</span></div>
              </div>
              <p className="mt-5 flex items-center gap-2 text-xs text-charcoal/45">
                <Shield className="h-4 w-4" /> 30-day satisfaction guarantee
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
