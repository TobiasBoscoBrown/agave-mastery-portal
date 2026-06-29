import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-agave-950 text-bone-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Logo dark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-200/70">
            A gated digital program from a consultant with 17+ years guiding the world's
            finest agave spirits — tequila, mezcal, raicilla & sotol — from palenque to glass.
          </p>
          <p className="mt-5 text-xs text-bone-200/40">
            MexDirect · Licensed importer & distributor · Fallbrook, USA · Est. 2022
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-light/80">Program</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-bone-200/70">
            <li><a href="/#program" className="transition hover:text-bone-50">What's inside</a></li>
            <li><a href="/#curriculum" className="transition hover:text-bone-50">Curriculum</a></li>
            <li><a href="/#pricing" className="transition hover:text-bone-50">Pricing</a></li>
            <li><a href="/apply" className="transition hover:text-bone-50">Advisory & partnership</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-light/80">Access</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-bone-200/70">
            <li><a href="/login" className="transition hover:text-bone-50">Member login</a></li>
            <li><a href="/checkout" className="transition hover:text-bone-50">Enroll</a></li>
            <li><a href="/admin" className="transition hover:text-bone-50">Admin dashboard</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-bone-50/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-bone-200/40 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} MexDirect. Interactive prototype — mock data only.</p>
          <p>Built for MexDirect as an application sample by Tobias.</p>
        </div>
      </div>
    </footer>
  );
}
