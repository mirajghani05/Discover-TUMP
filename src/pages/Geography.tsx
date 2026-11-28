import { Link } from 'react-router-dom';
import { CloudRain, Droplets, Mountain, Sprout, Thermometer } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { MapView } from '@/components/MapView';
import { PageHero, SectionHeading, Sources, VerificationBadge } from '@/components/UI';

const topics = [
  { icon: Mountain, title: 'Surrounding mountains', body: 'Makran’s settlements sit among rugged mountain and valley landscapes. Named peaks, passes and routes around Tump require survey and local verification before being mapped.', status: 'unverified' as const },
  { icon: Droplets, title: 'Nihing River / Nihing Kaur', body: 'The Department of Archaeology and Museums places Tump Qalat on the right bank of Nihing Kaur inside Tump village. No river geometry or additional stream coordinates are drawn here.', status: 'official' as const, sourceIds: ['doam-tump-qalat'] },
  { icon: Sprout, title: 'Agricultural landscapes', body: 'Date palms and smallholder farming are part of the wider Makran landscape, but no verified land-use map or cultivated-area figure for Tump is available in the reviewed sources.', status: 'unverified' as const },
  { icon: Thermometer, title: 'Climate', body: 'No station-based temperature series for Tump has been verified for this portal. Climate figures are requested from the Pakistan Meteorological Department before publication.', status: 'unverified' as const },
  { icon: CloudRain, title: 'Seasonal rainfall and water resources', body: 'Rainfall patterns, flood history, wells and water schemes affect daily life in Makran. Verified dates, measurements and scheme names are requested from official departments and residents.', status: 'unverified' as const },
];

export function Geography() {
  useSeo({
    title: 'Geography of Tump — Makran, Nihing Kaur and the landscape',
    description: 'Where Tump sits in Makran, the documented Nihing Kaur reference, surrounding landscapes, water resources and environmental questions awaiting local verification.',
    jsonLd: { '@type': 'Place', name: 'Tump', containedInPlace: { '@type': 'AdministrativeArea', name: 'Makran, Balochistan, Pakistan' } },
  });

  return (
    <>
      <PageHero eyebrow="Nature & geography" title="A landscape of valleys and resilience" subtitle="Tump lies in the Makran region of Balochistan. This section plots only verified point locations and is explicit about what is not yet mapped." image="/photos/landscape-02.jpg" />

      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <SectionHeading eyebrow="Physical setting" title="Understanding the region" description="Geographical claims on this site are tied to a published record or left open for verification." />
            <div className="grid gap-4 sm:grid-cols-2">
              {topics.map((topic) => (
                <article key={topic.title} className="surface p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-50 text-forest-700 dark:bg-white/5 dark:text-gold-300"><topic.icon size={19} /></span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-forest-900 dark:text-sand-100">{topic.title}</h3>
                  <p className="body-copy mt-2 text-sm">{topic.body}</p>
                  <div className="mt-4"><VerificationBadge value={topic.status} /></div>
                  {'sourceIds' in topic && topic.sourceIds && <Sources ids={topic.sourceIds} />}
                </article>
              ))}
            </div>
          </div>
          <aside className="space-y-5">
            <div className="surface p-6">
              <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-100">Location record</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="text-xs text-forest-800/55 dark:text-sand-200/55">Tump town</dt><dd className="font-bold text-forest-900 dark:text-sand-100">26.096935° N, 62.365363° E</dd></div>
                <div><dt className="text-xs text-forest-800/55 dark:text-sand-200/55">Tump Qalat</dt><dd className="font-bold text-forest-900 dark:text-sand-100">26.125000° N, 62.379166667° E</dd></div>
                <div><dt className="text-xs text-forest-800/55 dark:text-sand-200/55">Balicha</dt><dd className="font-bold text-forest-900 dark:text-sand-100">Coordinates not published</dd></div>
              </dl>
              <Sources ids={['wikipedia-tump-city', 'doam-tump-qalat', 'osm-tump']} />
            </div>
            <div className="surface p-6">
              <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-100">Environment</h3>
              <p className="body-copy mt-2 text-sm">Environmental challenges such as water scarcity, erosion and hazard exposure require local and departmental evidence. Descriptions and photographs are invited through the contribution system.</p>
              <Link to="/contribute" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Share local observations →</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-forest-900/10 bg-sand-100/70 py-16 dark:border-white/10 dark:bg-forest-950/50">
        <div className="container-page">
          <SectionHeading eyebrow="Map" title="Verified geography" description="Point locations from cited records only. No district boundary, river line or habitat polygon is inferred." />
          <MapView height="h-[450px]" />
        </div>
      </section>
    </>
  );
}
