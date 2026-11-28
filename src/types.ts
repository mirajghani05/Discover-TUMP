export type Lang = 'en' | 'ur' | 'bal';

export type Localized = Partial<Record<Lang, string>> & { en: string };

export type Verification = 'official' | 'census' | 'news' | 'academic' | 'community' | 'unverified';

export interface Source {
  id: string;
  title: string;
  organisation: string;
  url: string;
  type: Verification;
  published?: string;
  accessed: string;
  note?: string;
}

export interface VillageSection {
  id: string;
  title: Localized;
  body: Localized;
  verification: Verification;
  sourceIds?: string[];
  requested?: boolean;
}

export interface Village {
  id: string;
  slug: string;
  name: string;
  localName?: string;
  kind: 'town' | 'village' | 'tehsil';
  status: Verification;
  short: Localized;
  coordinates?: [number, number];
  distanceFromTump?: string;
  population?: { value: string; year: string; level: string };
  sections: VillageSection[];
  gallery: string[];
  sourceIds: string[];
  updated: string;
}

export interface Listing {
  id: string;
  slug: string;
  name: string;
  directory: 'education' | 'health' | 'business';
  category: string;
  location: string;
  level?: string;
  phone?: string;
  hours?: string;
  services: string[];
  coordinates?: [number, number];
  status: Verification;
  note?: string;
  sourceIds: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: Localized;
  date: string;
  author: string;
  sourceIds: string[];
  category: string;
  image: string;
  summary: Localized;
  body: Localized[];
  verification: Verification;
}

export interface Photo {
  id: string;
  src: string;
  title: string;
  category: 'landscape' | 'heritage' | 'culture' | 'village' | 'community' | 'agriculture';
  caption: string;
  credit: string;
  verification: Verification;
  villageSlug?: string;
}

export interface MapPoint {
  id: string;
  name: string;
  category: 'town' | 'village' | 'heritage' | 'nature' | 'education' | 'health' | 'administration';
  coordinates: [number, number];
  detail: string;
  sourceId: string;
  link?: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: Localized;
  body: Localized;
  verification: Verification;
  sourceIds: string[];
}

export interface CultureEntry {
  id: string;
  title: Localized;
  body: Localized;
  image?: string;
  sourceIds: string[];
  verification: Verification;
}

export interface Submission {
  id: string;
  type: string;
  name: string;
  contact: string;
  message: string;
  location?: string;
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Stat {
  id: string;
  label: Localized;
  value: string;
  detail: Localized;
  sourceIds: string[];
  year: string;
}
