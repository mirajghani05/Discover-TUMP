import type { Db, Resource } from '@/data/store';
import { addSubmission, getDb, hydrateDb, removeItem, setSubmissionStatus, upsert } from '@/data/store';
import type { Submission } from '@/types';

export const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '');
export const isRemote = Boolean(API_BASE);

function token() {
  return sessionStorage.getItem('discover-tump-token');
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}/api${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token() ? { Authorization: `Bearer ${token()}` } : {}),
      ...init?.headers,
    },
  });
  if (!response.ok) {
    const detail = (await response.json().catch(() => ({}))) as { message?: string };
    throw new Error(detail.message ?? `Request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

const publicResources: Resource[] = [
  'villages', 'listings', 'articles', 'photos', 'mapPoints', 'stats', 'culture', 'timeline',
];

export const api = {
  async list<K extends Resource>(resource: K): Promise<Db[K]> {
    return isRemote ? request<Db[K]>(`/${resource}`) : (getDb()[resource] as Db[K]);
  },
  async save<K extends Resource>(resource: K, item: Db[K][number]): Promise<void> {
    if (isRemote) await request(`/${resource}`, { method: 'POST', body: JSON.stringify(item) });
    upsert(resource, item);
  },
  async remove(resource: Resource, id: string): Promise<void> {
    if (isRemote) await request(`/${resource}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    removeItem(resource, id);
  },
  async login(email: string, password: string): Promise<{ token: string; role: string; email: string }> {
    return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  },
  async submit(payload: Omit<Submission, 'id' | 'createdAt' | 'status'>): Promise<void> {
    if (isRemote) {
      const result = await request<{ id: string }>('/submissions', { method: 'POST', body: JSON.stringify(payload) });
      addSubmission({ ...payload, id: result.id });
    } else {
      addSubmission(payload);
    }
  },
  async setSubmissionStatus(id: string, status: Submission['status']): Promise<void> {
    if (isRemote) {
      await request(`/submissions/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    }
    setSubmissionStatus(id, status);
  },
};

export async function loadRemoteDb(): Promise<void> {
  if (!isRemote) return;
  try {
    const entries = await Promise.all(publicResources.map(async (resource) => [resource, await api.list(resource)] as const));
    hydrateDb(Object.fromEntries(entries) as Partial<Db>);
  } catch (error) {
    console.warn('[api] Could not load remote records; keeping local data.', error);
  }
}

export async function loadRemoteSubmissions(): Promise<void> {
  if (!isRemote || !token()) return;
  try {
    hydrateDb({ submissions: await api.list('submissions') });
  } catch (error) {
    console.warn('[api] Could not load submissions for review.', error);
  }
}
