import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { allLessons } from '../data/course';
import type { TierId } from '../data/offers';

type User = {
  name: string;
  email: string;
  tier: TierId;
};

type Store = {
  user: User | null;
  isAuthed: boolean;
  completedLessons: Set<string>;
  login: (email: string, name?: string, tier?: TierId) => void;
  logout: () => void;
  toggleLesson: (id: string) => void;
  markComplete: (id: string) => void;
  progressPct: number;
  lastLessonId: string;
};

const StoreContext = createContext<Store | null>(null);

function nameFromEmail(email: string): string {
  const handle = email.split('@')[0] || 'Member';
  return handle
    .split(/[._-]/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Seed a couple of completed lessons so progress looks realistic on first login.
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(
    () => new Set(['l1', 'l2', 'l3']),
  );

  const value = useMemo<Store>(() => {
    const login = (email: string, name?: string, tier: TierId = 'self') => {
      setUser({ email, name: name ?? nameFromEmail(email), tier });
    };
    const logout = () => setUser(null);
    const toggleLesson = (id: string) =>
      setCompletedLessons((prev) => {
        const next = new Set(prev);
        next.has(id) ? next.delete(id) : next.add(id);
        return next;
      });
    const markComplete = (id: string) =>
      setCompletedLessons((prev) => new Set(prev).add(id));

    const progressPct = Math.round(
      (completedLessons.size / allLessons.length) * 100,
    );

    // "Continue where you left off" — first incomplete lesson.
    const lastLessonId =
      allLessons.find((l) => !completedLessons.has(l.id))?.id ?? allLessons[0].id;

    return {
      user,
      isAuthed: user !== null,
      completedLessons,
      login,
      logout,
      toggleLesson,
      markComplete,
      progressPct,
      lastLessonId,
    };
  }, [user, completedLessons]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
