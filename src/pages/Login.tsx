import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { useStore } from '../state/store';
import { ArrowRight, Lock } from '../icons';

type LocState = { from?: string };

export default function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as LocState | null)?.from ?? '/app';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const valid = /\S+@\S+\.\S+/.test(email) && password.length >= 1;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    login(email);
    navigate(from);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-agave-950 lg:block">
        <div
          className="grain absolute inset-0"
          style={{ background: 'linear-gradient(160deg,#1B3A2F,#0E1F18 70%)' }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{ background: 'radial-gradient(50% 40% at 30% 20%, rgba(201,137,47,0.2), transparent 60%)' }}
        />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo dark />
          <div>
            <h2 className="max-w-md font-serif text-4xl font-light leading-tight text-bone-50">
              Welcome back to your <span className="italic text-amber-light">Agave Mastery</span> portal.
            </h2>
            <p className="mt-4 max-w-sm text-bone-200/70">
              Pick up where you left off — every module, lesson, and resource, waiting for you.
            </p>
          </div>
          <p className="text-xs text-bone-200/40">Interactive prototype · mock data only</p>
        </div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center bg-bone-50 px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <span className="eyebrow">Member access</span>
          <h1 className="mt-2 font-serif text-3xl text-agave-900">Sign in</h1>
          <p className="mt-2 text-sm text-charcoal/55">
            This is a demo — <strong className="text-charcoal/80">any email and password</strong> will log you in.
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" type="email" className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="pw">Password</label>
              <input id="pw" type="password" className="input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit" disabled={!valid} className="btn-primary w-full disabled:opacity-40">
              Enter portal <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 flex items-center gap-2 text-xs text-charcoal/45">
            <Lock className="h-4 w-4" /> No real credentials are stored or sent.
          </p>
          <p className="mt-8 text-sm text-charcoal/55">
            Not enrolled yet?{' '}
            <Link to="/checkout" className="font-semibold text-terracotta-500 hover:text-terracotta-600">Enroll now →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
