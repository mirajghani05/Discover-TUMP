import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { clearSubmissions } from '@/data/store';
import { api, isRemote, loadRemoteSubmissions } from './api';

export type Role = 'super-admin' | 'editor' | 'community-contributor';

export interface AuthUser {
  email: string;
  role: Role;
  token?: string;
  demo?: boolean;
}

const KEY = 'discover-tump-session';

function readSession(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

interface AuthValue {
  user: AuthUser | null;
  remote: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginDemo: (role: Role) => void;
  logout: () => void;
  can: (roles: Role[]) => boolean;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readSession);

  useEffect(() => {
    if (isRemote) void loadRemoteSubmissions();
  }, []);

  const value = useMemo<AuthValue>(() => ({
    user,
    remote: isRemote,
    async login(email, password) {
      const result = await api.login(email, password);
      const next: AuthUser = { email: result.email, role: result.role as Role, token: result.token };
      try {
        sessionStorage.setItem(KEY, JSON.stringify(next));
        sessionStorage.setItem('discover-tump-token', result.token);
      } catch {
        // The session still works in memory when storage is unavailable.
      }
      await loadRemoteSubmissions();
      setUser(next);
    },
    loginDemo(role) {
      const next: AuthUser = { email: 'local-demo@discovertump.local', role, demo: true };
      try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch { /* memory-only session */ }
      setUser(next);
    },
    logout() {
      try {
        sessionStorage.removeItem(KEY);
        sessionStorage.removeItem('discover-tump-token');
      } catch { /* memory-only session */ }
      clearSubmissions();
      setUser(null);
    },
    can(roles) {
      return Boolean(user && roles.includes(user.role));
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
