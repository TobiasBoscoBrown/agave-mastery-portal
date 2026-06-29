import { Link } from 'react-router-dom';
import { AgaveMark } from '../icons';

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
          dark ? 'bg-bone-50/10 text-amber-light' : 'bg-agave-800 text-amber-light'
        }`}
      >
        <AgaveMark className="h-5 w-5" />
      </span>
      <span className="leading-none">
        <span
          className={`block font-serif text-lg font-semibold tracking-tight ${
            dark ? 'text-bone-50' : 'text-agave-900'
          }`}
        >
          Agave Mastery
        </span>
        <span
          className={`block text-[10px] font-medium uppercase tracking-[0.2em] ${
            dark ? 'text-bone-200/60' : 'text-charcoal/40'
          }`}
        >
          by MexDirect
        </span>
      </span>
    </Link>
  );
}
