import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Camera, Clock3, MapPin, Users } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { Breadcrumb, EmptyState, PageHero, Sources, VerificationBadge } from '@/components/UI';
import { NotFound } from './NotFound';

export function VillageProfile() {
  const { slug } = useParams();
  const { villages, photos } = useDb();
  const { t, l } = useI18n();
  const village = villages.find((item) => item.slug === slug);

  useSeo({
    title: village ? `${village.name} — village profile` : 'Page not found',
    description: village ? l(village.short) : undefined,
    jsonLd: village ? {
      '@type': 'Place', name: village.name, description: l(village.short),
      ...(village.coordinates ? { geo: { '@type': 'GeoCoordinates', latitude: village.coordinates[0], longitude: village.coordinates[1] } } : {}),
    } : undefined,
  });

  if (!village) return <NotFound />;

  const gallery = village.gallery
    .map((name) => photos.find((photo) => photo.src === `/photos/${name}.jpg`))
    .filter((photo): photo is (typeof photos)[number] => Boolean(photo));

  return (
    <>
      <PageHero eyebrow={`${village.kind} profile · ${village.status}`} title={village.name} subtitle={l(village.short)} image={gallery[0]?.src ?? '/photos/landscape-03.jpg'}>
        <div className="flex flex-wrap items-center gap-3">
          <VerificationBadge value={village.status} />
          {village.localName && <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm text-sand-100" dir="rtl">{village.localName}</span>}
          <Link to="/map" className="btn-secondary text-white">View on map <MapPin size={15} /></Link>
        </div>
      </PageHero>

      <section className="container-page py-12">
        <Breadcrumb items={[{ label: 'Villages', to: '/villages' }, { label: village.name }]} />

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="surface mb-6 grid gap-4 p-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-800/50 dark:text-sand-200/50">Coordinates</p>
                <p className="mt-2 text-sm font-bold text-forest-900 dark:text-sand-100">{village.coordinates ? `${village.coordinates[0].toFixed(5)}, ${village.coordinates[1].toFixed(5)}` : 'Not published'}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-800/50 dark:text-sand-200/50">Distance from Tump</p>
                <p className="mt-2 text-sm font-bold text-forest-900 dark:text-sand-100">{village.distanceFromTump ?? 'Not published'}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-800/50 dark:text-sand-200/50">Population</p>
                <p className="mt-2 text-sm font-bold text-forest-900 dark:text-sand-100">{village.population ? `${village.population.value} · ${village.population.year}` : 'Not published'}</p>
                {village.population && <p className="mt-1 text-[11px] text-forest-800/55 dark:text-sand-200/55">{village.population.level}</p>}
              </div>
            </div>

            <div className="space-y-5">
              {village.sections.map((section) => (
                <article key={section.id} className="surface p-6 sm:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">{l(section.title)}</h2>
                    <VerificationBadge value={section.verification} />
                  </div>
                  {section.requested && <p className="verification-note mb-4"><Clock3 size={15} className="mt-1 shrink-0" /> {t('common.requested')}</p>}
                  <p className="body-copy">{l(section.body)}</p>
                  <Sources ids={section.sourceIds ?? []} />
                </article>
              ))}
            </div>
          </div>

          <aside className="space-y-5">
            <div className="surface p-6">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><Camera size={17} className="text-gold-600" /> Photographs</h3>
              {gallery.length ? (
                <div className="grid grid-cols-2 gap-2">
                  {gallery.map((photo) => photo && (
                    <Link key={photo.id} to="/gallery" className="group relative overflow-hidden rounded-lg">
                      <img src={photo.src} alt={photo.title} loading="lazy" className="h-24 w-full object-cover transition group-hover:scale-110" />
                    </Link>
                  ))}
                </div>
              ) : <p className="text-xs leading-6 text-forest-800/60 dark:text-sand-200/60">No photographs verified for this profile yet.</p>}
              <p className="mt-3 text-[11px] leading-5 text-forest-800/55 dark:text-sand-200/55">Images from the supplied local collection are labelled until their exact subjects and permission records are confirmed.</p>
              <Link to="/gallery" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Open gallery <ArrowRight size={12} /></Link>
            </div>

            <div className="surface p-6">
              <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><Users size={17} className="text-gold-600" /> Know this place?</h3>
              <p className="text-sm leading-6 text-forest-800/70 dark:text-sand-200/65">Help complete this profile with photographs, names, dates and sources.</p>
              <Link to="/contribute" className="btn-primary mt-5 w-full text-xs">Submit information <ArrowRight size={14} /></Link>
            </div>

            <div className="surface p-6">
              <h3 className="mb-3 font-display text-lg font-semibold text-forest-900 dark:text-sand-100">Record sources</h3>
              <Sources ids={village.sourceIds} />
              <p className="mt-4 text-[11px] text-forest-800/55 dark:text-sand-200/55">Last reviewed: {village.updated}</p>
            </div>
          </aside>
        </div>

        {!gallery.length && <div className="mt-8"><EmptyState title="Photographs requested" description={t('common.requested')} action={<Link to="/contribute" className="btn-primary">Share a photograph</Link>} /></div>}
      </section>
    </>
  );
}
