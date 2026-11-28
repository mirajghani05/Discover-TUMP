import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { EmptyState, PageHero, VerificationBadge } from '@/components/UI';
import type { Verification } from '@/types';

interface Result {
  id: string;
  title: string;
  label: string;
  to?: string;
  href?: string;
  description: string;
  verification: Verification;
}

const services = [
  { title: 'Balochistan School Education Department', to: 'https://sedd.balochistan.gov.pk/', description: 'Official portal for school education records.' },
  { title: 'Balochistan Health Department', to: 'https://health.balochistan.gov.pk/', description: 'Official portal for health department information.' },
  { title: 'Pakistan Bureau of Statistics — Census 2023', to: 'https://census23.pbs.gov.pk/', description: 'Official census dashboard.' },
  { title: 'Department of Archaeology and Museums', to: 'https://doam.gov.pk/', description: 'Official archaeological site records.' },
];

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('q') ?? '';
  const [value, setValue] = useState(initial);
  const db = useDb();

  useEffect(() => {
    setValue(initial);
  }, [initial]);
  const { l } = useI18n();

  useSeo({ title: 'Search Discover Tump', description: 'Search villages, schools, health facilities, businesses, articles, heritage, cultural content and government services.' });

  const results = useMemo<Result[]>(() => {
    const q = initial.trim().toLowerCase();
    if (!q) return [];
    const out: Result[] = [];

    db.villages.forEach((v) => {
      if (`${v.name} ${v.localName ?? ''} ${l(v.short)}`.toLowerCase().includes(q)) out.push({ id: v.id, title: v.name, label: v.kind === 'town' ? 'Town' : v.kind === 'tehsil' ? 'Tehsil' : 'Village', to: `/villages/${v.slug}`, description: l(v.short), verification: v.status });
    });
    db.listings.forEach((item) => {
      if (`${item.name} ${item.location} ${item.category}`.toLowerCase().includes(q)) out.push({ id: item.id, title: item.name, label: item.directory, description: `${item.category} · ${item.location}`, verification: item.status });
    });
    db.articles.forEach((article) => {
      if (`${l(article.title)} ${l(article.summary)} ${article.category}`.toLowerCase().includes(q)) out.push({ id: article.id, title: l(article.title), label: 'Article', to: `/news/${article.slug}`, description: l(article.summary), verification: article.verification });
    });
    db.timeline.forEach((event) => {
      if (`${l(event.title)} ${l(event.body)}`.toLowerCase().includes(q)) out.push({ id: event.date, title: l(event.title), label: 'History', to: '/history', description: l(event.body), verification: event.verification });
    });
    db.culture.forEach((entry) => {
      if (`${l(entry.title)} ${l(entry.body)}`.toLowerCase().includes(q)) out.push({ id: entry.id, title: l(entry.title), label: 'Culture', to: '/culture', description: l(entry.body), verification: entry.verification });
    });
    db.photos.forEach((photo) => {
      if (`${photo.title} ${photo.category} ${photo.caption}`.toLowerCase().includes(q)) out.push({ id: photo.id, title: photo.title, label: 'Photograph', to: '/gallery', description: photo.caption, verification: photo.verification });
    });
    services.forEach((service) => {
      if (`${service.title} ${service.description}`.toLowerCase().includes(q)) out.push({ id: service.title, title: service.title, label: 'Government service', href: service.to, description: service.description, verification: 'official' });
    });
    return out;
  }, [initial, db, l]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setParams(value.trim() ? { q: value.trim() } : {});
  };

  return (
    <>
      <PageHero eyebrow="Global search" title="Search the portal" subtitle="One search across villages, institutions, articles, heritage, cultural notes, photographs and official services.">
        <form onSubmit={submit} className="flex max-w-2xl flex-col gap-3 rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur sm:flex-row">
          <label className="relative flex-1"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-200/70" /><input aria-label="Search the portal" value={value} onChange={(event) => setValue(event.target.value)} className="w-full rounded-xl bg-transparent py-3 pl-11 pr-4 text-sm text-white placeholder:text-sand-200/55 focus:outline-none" placeholder="Try “Balicha”, “Qalat”, “census”, “school”…" /></label>
          <button type="submit" className="btn-primary">Search <ArrowRight size={15} /></button>
        </form>
      </PageHero>
      <section className="container-page py-14">
        {!initial ? <EmptyState title="Start with a word or place name" description="Search results are grouped by category and show verification status." /> : results.length === 0 ? (
          <EmptyState title={`No results for “${initial}”`} description="Check the spelling, try a broader term, or contribute verified information for this topic." action={<Link to="/contribute" className="btn-primary">Suggest information</Link>} />
        ) : (
          <>
            <p className="mb-6 text-sm text-forest-800/60 dark:text-sand-200/60">{results.length} result{results.length === 1 ? '' : 's'} for <strong className="text-forest-900 dark:text-sand-100">“{initial}”</strong></p>
            <div className="space-y-3">
              {results.map((result) => (
                <article key={`${result.label}-${result.id}`} className="surface flex flex-wrap items-start justify-between gap-4 p-5">
                  <div className="max-w-3xl">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-300">{result.label}</p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-forest-900 dark:text-sand-100">{result.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-forest-800/70 dark:text-sand-200/65">{result.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <VerificationBadge value={result.verification} />
                    {result.to && <Link to={result.to} className="inline-flex items-center gap-1 text-xs font-bold text-gold-600">Open <ArrowRight size={12} /></Link>}
                    {result.href && <a href={result.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-gold-600">Official site <ArrowRight size={12} /></a>}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
