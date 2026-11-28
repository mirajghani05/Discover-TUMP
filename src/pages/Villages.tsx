import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPinned, Search, SlidersHorizontal } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { MapView } from '@/components/MapView';
import { EmptyState, PageHero, VerificationBadge } from '@/components/UI';

type Filter = 'all' | 'coords' | 'population' | 'requested';

export function Villages() {
  const { villages } = useDb();
  const { t, l } = useI18n();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<'alpha' | 'status'>('alpha');

  useSeo({
    title: 'Villages of Tump — villages and communities of Makran',
    description: 'Explore Tump town, Balicha (بالچا), Mand, Zamoran and reported rural settlements. Searchable directory with profile pages, sources and map coordinates where verified.',
    jsonLd: { '@type': 'CollectionPage', name: 'Villages of Tump', description: 'Village and community profiles for the Tump region, Balochistan.' },
  });

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = villages.filter((village) => {
      const matches = !normalized || `${village.name} ${village.localName ?? ''} ${l(village.short)}`.toLowerCase().includes(normalized);
      if (!matches) return false;
      if (filter === 'coords') return Boolean(village.coordinates);
      if (filter === 'population') return Boolean(village.population);
      if (filter === 'requested') return village.sections.some((section) => section.requested);
      return true;
    });
    return result.sort((a, b) => sort === 'alpha' ? a.name.localeCompare(b.name) : a.status.localeCompare(b.status));
  }, [villages, query, filter, sort, l]);

  const filters: Array<{ id: Filter; label: string }> = [
    { id: 'all', label: t('filter.all') },
    { id: 'coords', label: t('filter.withCoordinates') },
    { id: 'population', label: t('filter.withPopulation') },
    { id: 'requested', label: t('filter.requested') },
  ];

  return (
    <>
      <PageHero eyebrow="Villages & communities" title={t('villages.title')} subtitle={t('villages.subtitle')} image="/photos/landscape-02.jpg" />

      <section className="container-page py-14">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <label className="relative min-w-[240px] flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-800/45 dark:text-sand-200/50" />
            <input aria-label="Search villages" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search village names or local names…" className="input pl-11" />
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-forest-800/70 dark:text-sand-200/70">
            <SlidersHorizontal size={15} /> Sort
            <select value={sort} onChange={(event) => setSort(event.target.value as 'alpha' | 'status')} className="input w-auto py-2 text-xs">
              <option value="alpha">A – Z</option>
              <option value="status">Verification status</option>
            </select>
          </label>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button key={item.id} type="button" onClick={() => setFilter(item.id)} className={`chip transition ${filter === item.id ? 'border-gold-500/60 bg-gold-500/15 text-gold-700 dark:text-gold-300' : ''}`}>{item.label}</button>
          ))}
        </div>

        {!visible.length ? (
          <EmptyState title="No profiles match these filters" description="Try a different search term or clear the filters. New villages are added after verification." action={<button type="button" className="btn-primary" onClick={() => { setQuery(''); setFilter('all'); }}>Clear filters</button>} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((village) => (
              <Link key={village.id} to={`/villages/${village.slug}`} className="surface group p-6 transition hover:-translate-y-1 hover:border-gold-400/50 hover:shadow-lift">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">{village.name}</h2>
                    {village.localName && <p className="mt-1 text-sm text-gold-600 dark:text-gold-300" dir="rtl">{village.localName}</p>}
                  </div>
                  <VerificationBadge value={village.status} />
                </div>
                <p className="line-clamp-3 text-sm leading-6 text-forest-800/70 dark:text-sand-200/65">{l(village.short)}</p>
                <dl className="mt-5 space-y-2 border-t border-forest-900/10 pt-4 text-xs dark:border-white/10">
                  <div className="flex justify-between gap-3"><dt className="text-forest-800/55 dark:text-sand-200/55">Type</dt><dd className="font-semibold capitalize text-forest-900 dark:text-sand-100">{village.kind}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-forest-800/55 dark:text-sand-200/55">Map coordinates</dt><dd className="font-semibold text-forest-900 dark:text-sand-100">{village.coordinates ? `${village.coordinates[0].toFixed(4)}, ${village.coordinates[1].toFixed(4)}` : 'Not published'}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-forest-800/55 dark:text-sand-200/55">Population</dt><dd className="font-semibold text-forest-900 dark:text-sand-100">{village.population ? `${village.population.value} (${village.population.year}, ${village.population.level})` : 'Not published'}</dd></div>
                </dl>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-gold-600 dark:text-gold-300">Open profile <ArrowRight size={13} /></span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-2 flex items-center gap-2"><MapPinned size={15} /> Map-based exploration</p>
              <h2 className="section-title">Verified point locations</h2>
            </div>
            <Link to="/map" className="inline-flex items-center gap-2 text-sm font-bold text-gold-600 dark:text-gold-300">Full interactive map <ArrowRight size={15} /></Link>
          </div>
          <MapView height="h-[400px]" />
        </div>
      </section>
    </>
  );
}
