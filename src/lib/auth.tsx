import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { api, isRemote } from './api';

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

  const value = useMemo<AuthValue>(() => ({
    user,
    remote: isRemote,
    async login(email, password) {
      const result = await api.login(email, password);
      const next: AuthUser = { email: result.email, role: result.role as Role, token: result.token };
      sessionStorage.setItem(KEY, JSON.stringify(next));
      sessionStorage.setItem('discover-tump-token', result.token);
      setUser(next);
    },
    loginDemo(role) {
      const next: AuthUser = { email: 'local-demo@discovertump.local', role, demo: true };
      sessionStorage.setItem(KEY, JSON.stringify(next));
      setUser(next);
    },
    logout() {
      sessionStorage.removeItem(KEY);
      sessionStorage.removeItem('discover-tump-token');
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
