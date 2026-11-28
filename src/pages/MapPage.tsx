import { Link } from 'react-router-dom';
import { Info, MapPinned } from 'lucide-react';
import { useDb } from '@/data/store';
import { sourceMap } from '@/data/sources';
import { useSeo } from '@/lib/seo';
import { MapView } from '@/components/MapView';
import { PageHero, Sources, VerificationBadge } from '@/components/UI';

export function MapPage() {
  const { mapPoints } = useDb();
  useSeo({ title: 'Interactive Map of Tump — villages, heritage and verified locations', description: 'Explore verified point locations in Tump, Mand and Tump Qalat on an OpenStreetMap map. Category filters, search, popups and profile links.' });

  return (
    <>
      <PageHero eyebrow="Interactive map" title="See the region on a map" subtitle="Town, village and heritage points backed by a cited record. Filter categories, search names and open profiles." image="/photos/landscape-01.jpg" />
      <section className="container-page py-14">
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-sky-500/20 bg-sky-50/70 p-4 text-xs leading-6 text-sky-900 dark:bg-sky-500/10 dark:text-sky-100">
          <Info size={17} className="mt-0.5 shrink-0" />
          <span>OpenStreetMap data © contributors, ODbL. Balicha is not plotted because no independent coordinate record was found. No district boundary is drawn, and no school, hospital or government-office marker is added without a verified location.</span>
        </div>
        <MapView height="h-[560px]" />

        <div className="mt-10">
          <h2 className="section-title mb-5 flex items-center gap-2"><MapPinned size={22} className="text-gold-600" /> plotted records</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {mapPoints.map((point) => (
              <article key={point.id} className="surface p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-100">{point.name}</h3><VerificationBadge value="official" /></div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-600">{point.category}</p>
                <p className="body-copy mt-2 text-sm">{point.detail}</p>
                <p className="mt-3 text-xs font-semibold text-forest-800/70 dark:text-sand-200/70">{point.coordinates[0].toFixed(6)}, {point.coordinates[1].toFixed(6)}</p>
                <Sources ids={[point.sourceId]} />
                {point.link && <Link to={point.link} className="mt-4 inline-block text-xs font-bold text-gold-600">Open profile →</Link>}
                {!point.link && <a href={sourceMap[point.sourceId]?.url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-gold-600">Open source →</a>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
