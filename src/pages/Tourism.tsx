import { Link } from 'react-router-dom';
import { Camera, Compass, Landmark, Leaf, Mountain, Route } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { MapView } from '@/components/MapView';
import { PageHero, SectionHeading, Sources, VerificationBadge } from '@/components/UI';

const documented = [
  {
    title: 'Tump Qalat', icon: Landmark, image: '/photos/kalat-03.jpg', verification: 'official' as const,
    body: 'A published archaeological cemetery at 26.125000, 62.379166667, inside Tump village on the right bank of Nihing Kaur. The official record lists private ownership and no legal protection; public access is not established.',
    sourceIds: ['doam-tump-qalat'], to: '/history',
  },
  {
    title: 'Nihing Kaur', icon: Route, image: '/photos/landscape-02.jpg', verification: 'official' as const,
    body: 'Named in the DOAM record as the watercourse beside Tump Qalat. No river alignment, access point or safe visiting location is published here.',
    sourceIds: ['doam-tump-qalat'], to: '/geography',
  },
];

const suggested = [
  { title: 'Agricultural scenery', icon: Leaf, image: '/photos/landscape-01.jpg', body: 'Illustrative regional imagery from the supplied collection. Specific orchards and fields are awaiting named, permitted photographs.' },
  { title: 'Mountainous surroundings', icon: Mountain, image: '/photos/landscape-03.jpg', body: 'Makran’s mountain landscapes shape life across the region. Named viewpoints and routes require local verification.' },
  { title: 'Traditional settlements', icon: Compass, image: '/photos/culture-04.jpg', body: 'Village architecture and community life are best documented with residents’ permission. Balicha and other settlements are open for contributions.' },
];

export function Tourism() {
  useSeo({ title: 'Places to Explore near Tump — Tourism in Makran', description: 'Documented heritage places and suggested landscape photography locations around Tump. Public access is only stated where verified.' });

  return (
    <>
      <PageHero eyebrow="Tourism & exploration" title="Explore with care and curiosity" subtitle="A regional portal should distinguish a documented heritage site from a beautiful place that has not been confirmed as publicly accessible. This page does both." image="/photos/landscape-01.jpg" />

      <section className="container-page py-16">
        <SectionHeading eyebrow="Documented places" title="Backed by a published record" description="These locations have a citation. A citation does not automatically mean public access." />
        <div className="grid gap-6 md:grid-cols-2">
          {documented.map((place) => (
            <article key={place.title} className="surface overflow-hidden">
              <img src={place.image} alt="Photograph from the supplied local collection; exact subject to be confirmed" loading="lazy" className="h-56 w-full object-cover" />
              <div className="p-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h3 className="flex items-center gap-2 font-display text-xl font-semibold text-forest-900 dark:text-sand-100"><place.icon size={18} className="text-gold-600" />{place.title}</h3><VerificationBadge value={place.verification} /></div>
                <p className="body-copy">{place.body}</p>
                <Sources ids={place.sourceIds} />
                <Link to={place.to} className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Learn more →</Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading eyebrow="Suggested exploration" title="Landscapes and photographic places" description="These are thematic suggestions using illustrative imagery — not confirmed attractions, routes or access points." />
          <div className="grid gap-6 md:grid-cols-3">
            {suggested.map((place) => (
              <article key={place.title} className="surface overflow-hidden">
                <img src={place.image} alt={place.title} loading="lazy" className="h-44 w-full object-cover" />
                <div className="p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><place.icon size={17} className="text-gold-600" />{place.title}</h3>
                  <p className="body-copy mt-2 text-sm">{place.body}</p>
                  <div className="mt-4"><VerificationBadge value="unverified" /></div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="verification-note mt-10 max-w-4xl">Do not treat an image or a map point as permission to enter private land or an unprotected archaeological area. Ask locally, respect private property and follow applicable law.</div>
      </section>

      <section className="border-y border-forest-900/10 bg-sand-100/70 py-16 dark:border-white/10 dark:bg-forest-950/50">
        <div className="container-page">
          <SectionHeading eyebrow="Orientation" title="Mapped starting points" description="Use the map to see Tump town, Mand and the published Tump Qalat point." />
          <MapView height="h-[420px]" />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="surface flex flex-wrap items-center justify-between gap-5 p-8">
          <div><h2 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-100">Know a place worth documenting?</h2><p className="body-copy mt-2">Send its name, exact location, permission status and a photograph.</p></div>
          <div className="flex gap-3"><Link to="/contribute" className="btn-primary"><Camera size={15} /> Submit a place</Link><Link to="/gallery" className="btn-secondary">Photo gallery</Link></div>
        </div>
      </section>
    </>
  );
}
