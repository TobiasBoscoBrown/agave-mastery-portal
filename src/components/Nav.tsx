import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useStore } from '../state/store';
import { Menu, Close, ArrowRight } from '../icons';

const sectionLinks = [
  { label: 'The Program', href: '/#program' },
  { label: 'Curriculum', href: '/#curriculum' },
  { label: 'Pricing', href: '/#pricing' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { isAuthed } = useStore();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-bone-200/70 bg-bone-50/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {sectionLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-charcoal/70 transition hover:text-agave-800"
            >
              {l.label}
            </a>
          ))}
          <span className="h-4 w-px bg-bone-300" />
          <Link
            to="/admin"
            className="text-xs font-semibold uppercase tracking-wider text-charcoal/40 transition hover:text-terracotta-500"
          >
            Admin
          </Link>
          <Link
            to={isAuthed ? '/app' : '/login'}
            className="text-sm font-medium text-agave-800 transition hover:text-agave-600"
          >
            Member portal
          </Link>
          <button onClick={() => navigate('/checkout')} className="btn-primary py-2.5 text-sm">
            Enroll <ArrowRight className="h-4 w-4" />
          </button>
        </nav>

        <button
          className="rounded-lg p-2 text-agave-900 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-bone-200 bg-bone-50 px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {sectionLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal/80 hover:bg-bone-100"
              >
                {l.label}
              </a>
            ))}
            <Link to="/admin" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal/80 hover:bg-bone-100">Admin dashboard</Link>
            <Link to={isAuthed ? '/app' : '/login'} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal/80 hover:bg-bone-100">Member portal</Link>
            <button onClick={() => { setOpen(false); navigate('/checkout'); }} className="btn-primary mt-2 w-full">
              Enroll now <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
