import { useSyncExternalStore } from 'react';
import type { Article, CultureEntry, Listing, MapPoint, Photo, Stat, Submission, TimelineEvent, Village } from '@/types';
import { seedArticles, seedCulture, seedListings, seedMapPoints, seedPhotos, seedStats, seedTimeline, seedVillages } from './seed';

export interface Db {
  villages: Village[];
  listings: Listing[];
  articles: Article[];
  photos: Photo[];
  mapPoints: MapPoint[];
  submissions: Submission[];
  stats: Stat[];
  culture: CultureEntry[];
  timeline: TimelineEvent[];
}

export type Resource = keyof Db;

const STORAGE_KEY = 'discover-tump-db-v1';

function seedDb(): Db {
  return {
    villages: seedVillages,
    listings: seedListings,
    articles: seedArticles,
    photos: seedPhotos,
    mapPoints: seedMapPoints,
    submissions: [],
    stats: seedStats,
    culture: seedCulture,
    timeline: seedTimeline,
  };
}

function read(): Db {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...seedDb(), ...(JSON.parse(raw) as Partial<Db>) };
  } catch {
    // Corrupt local data falls back to the reviewed seed records.
  }
  return seedDb();
}

let state: Db = read();
const listeners = new Set<() => void>();

function commit(next: Db) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage quota errors should not break the reading experience.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useDb(): Db {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

export function getDb(): Db {
  return state;
}

export function resetDb() {
  commit(seedDb());
}

export function hydrateDb(next: Partial<Db>) {
  commit({ ...state, ...next });
}

export function clearSubmissions() {
  commit({ ...state, submissions: [] });
}

export function upsert<K extends Resource>(resource: K, item: Db[K][number]) {
  const collection = state[resource] as Array<{ id: string }>;
  const exists = collection.some((entry) => entry.id === item.id);
  const next = exists
    ? collection.map((entry) => (entry.id === item.id ? item : entry))
    : [...collection, item];
  commit({ ...state, [resource]: next });
}

export function removeItem(resource: Resource, id: string) {
  const collection = state[resource] as Array<{ id: string }>;
  commit({ ...state, [resource]: collection.filter((entry) => entry.id !== id) });
}

export function addSubmission(submission: Omit<Submission, 'id' | 'createdAt' | 'status'> & { id?: string }) {
  const { id, ...details } = submission;
  const item: Submission = {
    ...details,
    id: id ?? `sub-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  commit({ ...state, submissions: [item, ...state.submissions] });
  return item;
}

export function setSubmissionStatus(id: string, status: Submission['status']) {
  commit({
    ...state,
    submissions: state.submissions.map((entry) => (entry.id === id ? { ...entry, status } : entry)),
  });
}
