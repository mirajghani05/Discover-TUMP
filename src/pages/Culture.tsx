import { Link } from 'react-router-dom';
import { ArrowRight, Languages, Palette, Sparkles } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { PageHero, SectionHeading, Sources, VerificationBadge } from '@/components/UI';

export function Culture() {
  const { culture, photos } = useDb();
  const { lang, l, t } = useI18n();

  useSeo({
    title: 'Culture & Traditions of Tump — Balochi heritage in Makran',
    description: 'Balochi language, clothing, embroidery, music, poetry, food, weddings, Eid and hospitality in the Tump region — documented with sources and community contributions.',
    jsonLd: { '@type': 'Article', headline: 'Culture and traditions of the Tump region', inLanguage: ['en', 'ur', 'bal'] },
  });

  const culturePhotos = photos.filter((photo) => photo.category === 'culture').slice(0, 8);

  return (
    <>
      <PageHero eyebrow="Culture & traditions" title="A living Balochi heritage" subtitle="Language, craft, poetry, food and community life — presented as regional context, with Tump-specific details reserved for verified contributions." image="/photos/culture-04.jpg" />

      <section className="container-page py-16">
        <div className="surface mb-12 grid gap-6 p-7 md:grid-cols-[auto_1fr] md:items-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Languages size={24} /></span>
          <div>
            <h2 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">English · اردو · Balochi</h2>
            <p className="body-copy mt-2">{l({ en: 'This portal is translation-ready and supports right-to-left layout for Urdu and Balochi. Local Balochi names and expressions are never machine-translated. Balochi interface text is shown in English until native-speaker review is complete.', ur: 'یہ پورٹل ترجمے کے لیے تیار ہے اور اردو و بلوچی کے لیے دائیں سے بائیں ترتیب کو سپورٹ کرتا ہے۔ بلوچی مقامی ناموں کا مشینی ترجمہ نہیں کیا جاتا۔' })}</p>
            <p className="mt-2 text-xs text-gold-600 dark:text-gold-300">Current interface: {lang === 'en' ? 'English (LTR)' : lang === 'ur' ? 'اردو (RTL)' : 'Balochi layout (RTL, English labels pending review)'}</p>
          </div>
        </div>

        <SectionHeading eyebrow="Cultural record" title="Traditions and everyday life" description="Each note states its evidence type. Customs are not described as unique to Tump unless a verified local source supports that claim." />

        <div className="grid gap-5 md:grid-cols-2">
          {culture.map((entry) => (
            <article key={entry.id} className="surface overflow-hidden">
              {entry.image && <img src={`/photos/${entry.image}.jpg`} alt="Photograph from the supplied local culture collection; subject to be confirmed" loading="lazy" className="h-52 w-full object-cover" />}
              <div className="p-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">{l(entry.title)}</h3>
                  <VerificationBadge value={entry.verification} />
                </div>
                <p className="body-copy">{l(entry.body)}</p>
                <Sources ids={entry.sourceIds} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-forest-900/10 bg-sand-100/70 py-16 dark:border-white/10 dark:bg-forest-950/50">
        <div className="container-page">
          <SectionHeading eyebrow="Visual record" title="Culture in photographs" description="Supplied community images. Exact subjects, photographers and permissions still require confirmation before final credits are published." />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {culturePhotos.map((photo) => (
              <Link key={photo.id} to="/gallery" className="group relative overflow-hidden rounded-xl">
                <img src={photo.src} alt={photo.title} loading="lazy" className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent opacity-70" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white">{photo.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="surface flex flex-wrap items-center justify-between gap-6 p-8">
          <div className="max-w-2xl">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-forest-900 dark:text-sand-100"><Sparkles size={20} className="text-gold-600" /> Add your voice</h2>
            <p className="body-copy mt-3">{t('home.community')} Send a poem, proverb, song description, recipe or family story — with the contributor's name and permission.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contribute" className="btn-primary">Contribute <ArrowRight size={15} /></Link>
            <Link to="/gallery" className="btn-secondary"><Palette size={15} /> Gallery</Link>
          </div>
        </div>
      </section>
    </>
  );
}
