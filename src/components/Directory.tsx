import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, ExternalLink, MapPin, Phone, Search } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { EmptyState, PageHero, SectionHeading, Sources, VerificationBadge } from '@/components/UI';
import type { Listing } from '@/types';

interface DirectoryProps {
  directory: Listing['directory'];
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: string[];
  emptyDescription: string;
  officialUrl: string;
  officialLabel: string;
  image: string;
  article?: string;
}

export function Directory({ directory, eyebrow, title, subtitle, categories, emptyDescription, officialUrl, officialLabel, image, article }: DirectoryProps) {
  const { listings } = useDb();
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const records = useMemo(() => listings.filter((item) => {
    if (item.directory !== directory) return false;
    const matches = !query.trim() || `${item.name} ${item.location} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase());
    return matches && (category === 'all' || item.category === category);
  }), [listings, directory, query, category]);

  const availableCategories = ['all', ...new Set([...categories, ...listings.filter((item) => item.directory === directory).map((item) => item.category)])];

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} image={image} />
      <section className="container-page py-16">
        {article && <p className="body-copy mb-8 max-w-3xl">{article}</p>}

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <label className="relative min-w-[240px] flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-800/45 dark:text-sand-200/50" />
            <input aria-label="Search directory records" value={query} onChange={(event) => setQuery(event.target.value)} className="input pl-11" placeholder={`Search ${directory === 'health' ? 'health facilities' : directory === 'education' ? 'institutions' : 'businesses'}…`} />
          </label>
          <a href={officialUrl} target="_blank" rel="noreferrer" className="btn-secondary text-xs">Official portal <ExternalLink size={14} /></a>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {availableCategories.map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} className={`chip capitalize transition ${category === item ? 'border-gold-500/60 bg-gold-500/15 text-gold-700 dark:text-gold-300' : ''}`}>{item === 'all' ? t('filter.all') : item}</button>
          ))}
        </div>

        {!records.length ? (
          <EmptyState title={t('common.noResults')} description={emptyDescription} action={<Link to="/contribute" className="btn-primary">Submit a verified record</Link>} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {records.map((item) => (
              <article key={item.id} className="surface p-6">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-100">{item.name}</h3>
                  <VerificationBadge value={item.status} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-600 dark:text-gold-300">{item.category}{item.level ? ` · ${item.level}` : ''}</p>
                <div className="mt-4 space-y-2 text-sm text-forest-800/70 dark:text-sand-200/65">
                  <p className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0" />{item.location}</p>
                  {item.phone && <p className="flex items-start gap-2"><Phone size={15} className="mt-0.5 shrink-0" />{item.phone}</p>}
                  {item.hours && <p className="flex items-start gap-2"><Clock3 size={15} className="mt-0.5 shrink-0" />{item.hours}</p>}
                </div>
                {item.services.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{item.services.map((service) => <span key={service} className="chip text-[11px]">{service}</span>)}</div>}
                {item.note && <p className="mt-4 text-xs leading-6 text-forest-800/60 dark:text-sand-200/60">{item.note}</p>}
                <Sources ids={item.sourceIds} />
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="surface p-7">
            <SectionHeading eyebrow="Verification" title="How records are added" />
            <p className="body-copy">No institution, clinic or business is fabricated. A record appears only after its name, location and evidence are checked. Community submissions enter a review queue before publication.</p>
          </div>
          <div className="surface p-7">
            <SectionHeading eyebrow="Official verification" title={officialLabel} />
            <p className="body-copy">Use the official portal to cross-check government records, and send confirmed details through the contribution form.</p>
            <a href={officialUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Open official portal <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </section>
    </>
  );
}
