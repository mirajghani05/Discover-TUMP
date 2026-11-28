import { Link } from 'react-router-dom';
import { Leaf, Package, Sprout, Truck, Users, Warehouse } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { PageHero, SectionHeading, VerificationBadge } from '@/components/UI';

const topics = [
  { icon: Sprout, title: 'Date palm cultivation', body: 'Date palms are associated with Makran’s agricultural landscape. Verified orchard locations, varieties, harvest calendar and production figures for Tump have not been published in the sources reviewed.' },
  { icon: Leaf, title: 'Fruit and vegetable farming', body: 'Small-scale cultivation supports household livelihoods across the region. Crop lists and seasonal calendars should come from local farmers and agriculture officials rather than assumption.' },
  { icon: Users, title: 'Livestock', body: 'Herding and household livestock are part of rural life in Makran. Breed, herd-size and market data require community and departmental verification.' },
  { icon: Warehouse, title: 'Local markets', body: 'Market names, opening days and trade specialities are requested from residents. No prices or commodity volumes are shown because they change and cannot be verified from the reviewed sources.' },
  { icon: Package, title: 'Small businesses', body: 'Shops, repair services, transport providers and agricultural suppliers form the local economy. Verified listings can be managed in the business directory after review.' },
  { icon: Truck, title: 'Trade and transportation', body: 'Road connections link Tump with Mand and other settlements. Local reporting describes difficult road conditions, but current route status must be confirmed before publication.' },
];

export function Agriculture() {
  useSeo({ title: 'Agriculture & Local Economy — Tump, Makran', description: 'Date palms, smallholder farming, livestock, markets and local enterprise in the Tump region — with no invented production or price figures.' });

  return (
    <>
      <PageHero eyebrow="Agriculture & economy" title="The land that sustains the region" subtitle="A dedicated section for farming, date palms, livestock and local enterprise — documenting practice without inventing figures." image="/photos/landscape-03.jpg" />

      <section className="container-page py-16">
        <div className="surface mb-12 grid gap-6 p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="section-title">Why agriculture matters here</h2>
            <p className="body-copy mt-4 max-w-3xl">In Makran, agriculture and livestock are closely tied to water availability, seasonal conditions and household livelihoods. This portal treats the sector as central to the region's story, but will only publish named farms, schemes, yields or prices when a resident or official source can verify them.</p>
          </div>
          <img src="/photos/landscape-01.jpg" alt="Landscape from the supplied local collection; exact location unverified" loading="lazy" className="h-40 w-full rounded-xl object-cover md:w-64" />
        </div>

        <SectionHeading eyebrow="Local economy" title="Fields, herds, markets and services" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <article key={topic.title} className="surface p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-500/15 text-gold-700 dark:text-gold-300"><topic.icon size={19} /></span>
              <h3 className="mt-4 font-display text-lg font-semibold text-forest-900 dark:text-sand-100">{topic.title}</h3>
              <p className="body-copy mt-2 text-sm">{topic.body}</p>
              <div className="mt-4"><VerificationBadge value="unverified" /></div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="surface p-7">
            <h3 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">Employment and opportunity</h3>
            <p className="body-copy mt-3">Employment data, skills programmes and vocational opportunities in Tump are not available in the reviewed sources. Verified information from education, labour and development departments is requested.</p>
            <Link to="/education" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600">See education directory →</Link>
          </div>
          <div className="surface p-7">
            <h3 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">Agricultural development</h3>
            <p className="body-copy mt-3">Radio Pakistan reported farmer support cheques under the Green Pakistan Initiative at a May 2026 public forum in Tump District. Scheme details and beneficiary lists are not reproduced here because they were not independently verified.</p>
            <Link to="/news/first-khuli-kachehri-tump" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Read the cited report →</Link>
          </div>
        </div>

        <div className="verification-note mt-10 max-w-4xl">No production figures, acreage, market prices or business names are published on this page. To contribute verified information, use the community form and include a source or your name as contributor.</div>
      </section>
    </>
  );
}
