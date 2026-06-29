import { Link } from 'react-router-dom';
import SiteShell from '../components/SiteShell';
import { offers } from '../data/offers';
import { modules } from '../data/course';
import { Check, ArrowRight, Star, Quote, Shield, Layers } from '../icons';

const stats = [
  { value: '17+', label: 'Years of expertise' },
  { value: '200+', label: 'Spirits evaluated' },
  { value: '5', label: 'Spirit categories' },
  { value: '1:1', label: 'Producer relationships' },
];

const pillars = [
  { title: 'Botany & Terroir', desc: 'Understand the plant, the soil, and the regional signatures that define every glass.' },
  { title: 'Production & Craft', desc: 'From the jima to clay-pot distillation — the methods that separate craft from commodity.' },
  { title: 'Sensory Mastery', desc: 'Build a precise tasting vocabulary and learn to identify quality, flaws, and additives.' },
  { title: 'Commerce & Sourcing', desc: 'Import compliance, ethical sourcing, pricing, and building a portfolio that sells.' },
];

const testimonials = [
  { quote: 'The most rigorous agave education I have encountered. It reshaped how our entire bar program sources and sells.', name: 'Daniela R.', role: 'Beverage Director, Los Angeles' },
  { quote: 'I went from enthusiast to credible buyer in weeks. The sourcing module alone paid for itself ten times over.', name: 'Marcus T.', role: 'Independent Importer' },
  { quote: 'Finally, a program that respects the producers and the spirit. Deep, honest, and beautifully taught.', name: 'Sofía L.', role: 'Restaurateur, Austin' },
];

export default function Landing() {
  return (
    <SiteShell>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-agave-950">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(60% 50% at 75% 0%, rgba(201,137,47,0.22), transparent 60%), radial-gradient(50% 60% at 10% 100%, rgba(194,90,55,0.18), transparent 55%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="max-w-3xl animate-fadeUp">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-gold/30 bg-amber-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-light">
              <Star className="h-3.5 w-3.5" /> The Agave Mastery Program
            </span>
            <h1 className="mt-6 font-serif text-5xl font-light leading-[1.05] tracking-tight text-bone-50 sm:text-6xl lg:text-7xl">
              Seventeen years of agave,
              <span className="block italic text-amber-light">distilled into one program.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-bone-200/80">
              Tequila, mezcal, raicilla, sotol — the world's finest agave spirits demand more than
              a tasting note. Learn the plant, the craft, the palate, and the trade from a
              consultant who has spent a career at the source.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/checkout" className="btn-gold">
                Enroll for $1,500 <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#pricing" className="text-sm font-semibold text-bone-100 underline-offset-4 transition hover:text-amber-light hover:underline">
                Explore advisory & partnership →
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-bone-50/10 pt-10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-3xl font-light text-amber-light sm:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-bone-200/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="relative bg-bone-50 py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-agave-900 shadow-card">
              <div
                className="grain relative h-full w-full"
                style={{
                  background:
                    'linear-gradient(160deg, #1B3A2F 0%, #13261D 55%, #0E1F18 100%)',
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(40% 40% at 70% 25%, rgba(201,137,47,0.25), transparent 60%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="font-serif text-2xl italic text-amber-light">"The agave remembers everything —</p>
                  <p className="font-serif text-2xl italic text-bone-100/90">the soil, the sun, the patience."</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 -top-4 hidden rounded-2xl bg-terracotta-500 px-5 py-4 text-bone-50 shadow-lift lg:block">
              <div className="font-serif text-3xl font-light">17+</div>
              <div className="text-[10px] uppercase tracking-wider text-bone-100/80">years at the source</div>
            </div>
          </div>

          <div>
            <span className="eyebrow">The story</span>
            <h2 className="mt-3 font-serif text-4xl font-light leading-tight text-agave-900 lg:text-5xl">
              From the palenques of Oaxaca to your palate.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/75">
              <p>
                For more than seventeen years, our founding consultant has lived inside the world of
                agave — walking the highland fields of Jalisco, sitting with mezcaleros over copitas
                of still-warm distillate, and learning the difference between a spirit that is made
                and one that is <em>crafted</em>.
              </p>
              <p>
                That expertise built MexDirect, a licensed importer of premium agave spirits. Now it
                becomes <strong>Agave Mastery</strong> — a structured program that hands you the same
                framework used to evaluate, source, and sell the finest bottles in the world.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {['A career spent at the source, not behind a desk', 'Direct relationships with producers and palenques', 'A repeatable framework — not opinions'].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-charcoal/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-agave-800 text-bone-50">
                    <Check className="h-3 w-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section id="program" className="bg-agave-900 py-20 text-bone-100 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-light">What's inside</span>
            <h2 className="mt-3 font-serif text-4xl font-light leading-tight text-bone-50 lg:text-5xl">
              Four pillars. One complete education.
            </h2>
            <p className="mt-5 text-lg text-bone-200/70">
              The program is built around the same four pillars a professional buyer relies on every
              day — taught in depth, with downloadable references you'll keep for life.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className="group rounded-3xl border border-bone-50/10 bg-bone-50/[0.04] p-7 transition-all duration-300 hover:border-amber-gold/30 hover:bg-bone-50/[0.07]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-gold/15 font-serif text-lg text-amber-light">
                    {i + 1}
                  </span>
                  <h3 className="font-serif text-xl text-bone-50">{p.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-bone-200/65">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM PREVIEW */}
      <section id="curriculum" className="bg-bone-50 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow">The curriculum</span>
              <h2 className="mt-3 font-serif text-4xl font-light leading-tight text-agave-900 lg:text-5xl">
                Five modules. Seventeen lessons.
              </h2>
            </div>
            <Link to="/checkout" className="hidden text-sm font-semibold text-terracotta-500 hover:text-terracotta-600 sm:inline-flex sm:items-center sm:gap-1.5">
              Unlock full access <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {modules.map((m) => (
              <div key={m.id} className="card flex items-start gap-4 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-agave-800 font-serif text-xl text-amber-light">
                  {m.index}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg text-agave-900">{m.title}</h3>
                  <p className="text-sm text-charcoal/55">{m.subtitle}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-charcoal/45">
                    <Layers className="h-3.5 w-3.5" /> {m.lessons.length} lessons
                    <span className="mx-1 h-1 w-1 rounded-full bg-charcoal/20" />
                    {m.lessons.reduce((a, l) => a + parseInt(l.duration), 0)} min
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-bone-100 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="text-center">
            <span className="eyebrow">Social proof</span>
            <h2 className="mt-3 font-serif text-4xl font-light text-agave-900 lg:text-5xl">
              Trusted by buyers, bars & restaurateurs.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card flex flex-col p-7">
                <Quote className="h-7 w-7 text-terracotta-400" />
                <blockquote className="mt-4 flex-1 font-serif text-lg italic leading-relaxed text-agave-900">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-bone-200 pt-4">
                  <div className="text-sm font-semibold text-agave-900">{t.name}</div>
                  <div className="text-xs text-charcoal/50">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING — OFFER LADDER */}
      <section id="pricing" className="relative overflow-hidden bg-agave-950 py-20 lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: 'radial-gradient(50% 50% at 50% 0%, rgba(201,137,47,0.16), transparent 60%)' }}
        />
        <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-light">Choose your path</span>
            <h2 className="mt-3 font-serif text-4xl font-light text-bone-50 lg:text-5xl">
              Three ways to master agave.
            </h2>
            <p className="mt-5 text-lg text-bone-200/70">
              Start self-paced, or bring us in to build your program with you — or for you.
            </p>
          </div>

          <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
            {offers.map((o) => (
              <div
                key={o.id}
                className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 ${
                  o.highlighted
                    ? 'border-2 border-amber-gold bg-bone-50 shadow-lift lg:-translate-y-3'
                    : 'border border-bone-50/12 bg-bone-50/[0.04] hover:bg-bone-50/[0.07]'
                }`}
              >
                {o.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-terracotta-500 px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-bone-50 shadow-soft">
                    {o.badge}
                  </span>
                )}
                <div>
                  <h3 className={`font-serif text-xl ${o.highlighted ? 'text-agave-900' : 'text-bone-50'}`}>{o.name}</h3>
                  <p className={`mt-1 text-sm ${o.highlighted ? 'text-charcoal/55' : 'text-bone-200/55'}`}>{o.tagline}</p>
                  <div className={`mt-5 font-serif text-5xl font-light ${o.highlighted ? 'text-agave-900' : 'text-amber-light'}`}>
                    {o.priceLabel}
                  </div>
                  <p className={`mt-3 text-sm leading-relaxed ${o.highlighted ? 'text-charcoal/65' : 'text-bone-200/60'}`}>{o.description}</p>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {o.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${o.highlighted ? 'text-charcoal/75' : 'text-bone-200/70'}`}>
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${o.highlighted ? 'text-agave-600' : 'text-amber-light'}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={o.ctaRoute}
                  className={`mt-8 ${o.highlighted ? 'btn-primary' : 'btn-ghost border-bone-50/25 text-bone-50 hover:bg-bone-50/10'} w-full`}
                >
                  {o.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-bone-200/45">
            <Shield className="h-4 w-4" /> Secure enrollment · Lifetime access · 30-day satisfaction guarantee
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
