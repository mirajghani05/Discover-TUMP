import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Landmark, ScrollText } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { PageHero, SectionHeading, Sources, VerificationBadge } from '@/components/UI';

export function History() {
  const { timeline, photos } = useDb();
  const { l } = useI18n();

  useSeo({
    title: 'History & Heritage of Tump — Tump Qalat and Makran',
    description: 'Documented history of Tump and Makran: the Tump Qalat archaeological cemetery, published research, census milestones and the 2026 district notification.',
    jsonLd: { '@type': 'Article', headline: 'History and heritage of Tump', about: ['Tump Qalat', 'Makran', 'Tump District'] },
  });

  const heritagePhotos = photos.filter((photo) => photo.category === 'heritage').slice(0, 6);

  return (
    <>
      <PageHero eyebrow="History & heritage" title="The layers of Tump's past" subtitle="Archaeological records, published research and verified administrative milestones — with clear limits on what is not yet known." image="/photos/kalat-03.jpg" />

      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="surface p-7 sm:p-9">
            <p className="eyebrow mb-3">Documented archaeological site</p>
            <h2 className="section-title">Tump Qalat</h2>
            <div className="mt-4"><VerificationBadge value="official" /></div>
            <p className="body-copy mt-6">{l({ en: 'The Department of Archaeology and Museums, Pakistan, records Tump Qalat as an archaeological cemetery inside Tump village on the right bank of Nihing Kaur. It describes a large cemetery of cairns of round, oval, square and rectangular shapes, associated with the Zangian period (2nd century BCE–2nd century CE).' })}</p>
            <p className="body-copy mt-4">{l({ en: 'The official record gives coordinates 26.125000, 62.379166667, lists private ownership and states that the site is not legally protected. It also notes that the mound is nearly destroyed and cites the 1990 study by Roland Besenval and Paul Sanlaville published in Mesopotamia, Vol. 25.' })}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[['Site type', 'Cemetery'], ['Period', '2nd c. BCE–2nd c. CE'], ['Legal status', 'Not protected']].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-sand-100 p-4 dark:bg-white/5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-forest-800/50 dark:text-sand-200/50">{label}</p>
                  <p className="mt-1 text-sm font-bold text-forest-900 dark:text-sand-100">{value}</p>
                </div>
              ))}
            </div>
            <p className="verification-note mt-6">Public access, opening hours, visitor facilities and guided tours are <strong>not established</strong> by the cited record. This site therefore does not present Tump Qalat as a confirmed ticketed attraction.</p>
            <Sources ids={['doam-tump-qalat', 'doam-home']} />
          </div>

          <div className="space-y-5">
            <div className="surface p-7">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-forest-900 dark:text-sand-100"><ScrollText size={18} className="text-gold-600" /> Ancient Makran</h3>
              <p className="body-copy mt-4">{l({ en: 'Makran is a historical region of south-western Balochistan. Archaeological research in the wider Kech–Makran area includes settlements and cemeteries of several periods. Only records that can be tied to Tump are described on this page; nearby sites such as Shahi Tump should not be confused with Tump town.' })}</p>
              <Sources ids={['doam-tump-qalat']} />
            </div>
            <div className="surface p-7">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-forest-900 dark:text-sand-100"><BookOpen size={18} className="text-gold-600" /> Oral histories and photographs</h3>
              <p className="body-copy mt-4">Family accounts, old photographs, inscriptions and documents can transform how the region is understood. None are published here without an identified contributor and review.</p>
              <Link to="/contribute" className="btn-primary mt-5 text-xs">Share historical information <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-forest-900/10 bg-sand-100/70 py-16 dark:border-white/10 dark:bg-forest-950/50">
        <div className="container-page">
          <SectionHeading eyebrow="Timeline" title="Verified milestones" description="Dates are shown with their evidence type. Where sources differ, the difference is stated rather than smoothed over." />
          <div className="relative mx-auto max-w-4xl border-l-2 border-gold-500/40 pl-6 sm:pl-10">
            {[...timeline].sort((a, b) => b.date.localeCompare(a.date)).map((event) => (
              <div key={event.date + event.title.en} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-[var(--page)] bg-gold-500 sm:-left-[47px]" />
                <div className="surface p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-3"><span className="text-xs font-bold uppercase tracking-wider text-gold-600 dark:text-gold-300">{event.date}</span><VerificationBadge value={event.verification} /></div>
                  <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-100">{l(event.title)}</h3>
                  <p className="body-copy mt-2">{l(event.body)}</p>
                  <Sources ids={event.sourceIds} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <SectionHeading eyebrow="Heritage photographs" title="Images from the local collection" description="These photographs were supplied in the project's Tump Kalat folder. Their exact subjects and photographer credits await community confirmation." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {heritagePhotos.map((photo) => (
            <figure key={photo.id} className="surface overflow-hidden">
              <img src={photo.src} alt={photo.title} loading="lazy" className="h-56 w-full object-cover" />
              <figcaption className="p-4 text-xs leading-6 text-forest-800/65 dark:text-sand-200/65"><strong className="text-forest-900 dark:text-sand-100">{photo.title}</strong><br />{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-2 text-sm text-forest-800/60 dark:text-sand-200/60"><Landmark size={16} /> Need to verify a heritage site? <Link to="/map" className="font-bold text-gold-600">See the mapped record</Link>.</div>
      </section>
    </>
  );
}
