import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Compass, GraduationCap, HeartPulse, Landmark, MapPin, Mountain, Newspaper,
  Palette, Search, Store, Users, Wheat,
} from 'lucide-react';
import { useDb } from '@/data/store';
import { categories } from '@/data/seed';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { MapView } from '@/components/MapView';
import { SectionHeading, Sources, VerificationBadge } from '@/components/UI';

const icons = { Landmark, Palette, MapPin, Mountain, Wheat, GraduationCap, HeartPulse, Compass, Store, Newspaper };

export function Home() {
  const { villages, articles, stats } = useDb();
  const { t, l } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useSeo({
    title: 'Discover Tump — The Heart of Makran',
    description: 'Explore Tump, Balochistan: its villages including Balicha, Balochi culture, Makran geography, Tump Qalat heritage, schools, healthcare and community updates.',
    jsonLd: {
      '@type': 'WebSite', name: 'Discover Tump', url: window.location.origin,
      description: 'A digital hometown, heritage, culture and community portal for Tump and its surrounding villages in Makran, Balochistan, Pakistan.',
      inLanguage: ['en', 'ur', 'bal'],
    },
  });

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  };

  const featured = villages.filter((v) => ['tump', 'balicha', 'mand'].includes(v.slug));

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[640px] overflow-hidden bg-forest-950 sm:min-h-[720px]">
        <img src="/photos/landscape-01.jpg" alt="Landscape from the supplied local photograph collection; exact location to be confirmed" className="absolute inset-0 h-full w-full object-cover opacity-70 animate-slow-zoom" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/40" />
        <div className="container-page relative flex min-h-[640px] flex-col justify-center py-24 sm:min-h-[720px]">
          <div className="max-w-3xl animate-fade-up">
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-gold-300">
              <span className="h-px w-10 bg-gold-400" />{t('hero.kicker')}
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[0.98] text-white sm:text-7xl lg:text-8xl">
              {t('hero.title')}<span className="text-gold-400">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sand-100/85 sm:text-2xl sm:leading-9">{t('hero.subtitle')}</p>
            <p className="mt-4 font-display text-base italic text-gold-300/90 sm:text-lg">{t('hero.tagline')}</p>

            <form onSubmit={onSearch} className="mt-9 flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur-xl sm:flex-row">
              <label className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-200/70" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl bg-transparent py-3 pl-11 pr-4 text-sm text-white placeholder:text-sand-200/55 focus:outline-none" placeholder={t('hero.search')} aria-label="Search Discover Tump" />
              </label>
              <button type="submit" className="btn-primary shrink-0"><Search size={16} /> {t('nav.search')}</button>
            </form>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/villages/tump" className="btn-primary">{t('hero.explore')} <ArrowRight size={16} /></Link>
              <Link to="/villages" className="btn-secondary text-white">{t('hero.villages')}</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-sand-200/50 lg:flex">
          Scroll to discover <span className="h-10 w-px bg-gradient-to-b from-gold-400 to-transparent" />
        </div>
      </section>

      {/* Introduction */}
      <section className="container-page py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow mb-4">Welcome to Makran</p>
            <h2 className="section-title max-w-2xl">{t('home.intro')}</h2>
            <div className="mt-6 space-y-5">
              <p className="body-copy">{l({ en: 'Tump is a town and district in the Makran region of Balochistan, Pakistan. It sits near the Iranian border and has long been connected to the wider Makran landscape of river valleys, agricultural land and mountain settlements.' })}</p>
              <p className="body-copy">{l({ en: 'This portal documents Tump town, Balicha and other surrounding communities side by side. Every profile separates published evidence from information still requested from residents, so that the region can be represented fairly and accurately.' })}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/villages/tump" className="btn-primary">Tump town <ArrowRight size={15} /></Link>
              <Link to="/history" className="btn-secondary">Our heritage</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src="/photos/culture-04.jpg" alt="Photograph from the supplied local culture collection; subject to be confirmed" loading="lazy" className="h-64 w-full rounded-2xl object-cover shadow-soft sm:h-80" />
            <div className="mt-10 space-y-3">
              <img src="/photos/landscape-02.jpg" alt="Illustrative regional landscape; exact location unverified" loading="lazy" className="h-40 w-full rounded-2xl object-cover shadow-soft sm:h-52" />
              <img src="/photos/kalat-03.jpg" alt="Photograph supplied in the Tump Kalat folder; exact subject to be confirmed" loading="lazy" className="h-32 w-full rounded-2xl object-cover shadow-soft sm:h-40" />
            </div>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="border-y border-forest-900/10 bg-sand-100/70 py-20 dark:border-white/10 dark:bg-forest-950/50">
        <div className="container-page">
          <SectionHeading eyebrow="Explore the region" title="Town, villages and rural communities" description="Start with Tump town, Balicha and the wider network of settlements. Each card leads to a profile with sources and open questions." action={<Link to="/villages" className="inline-flex items-center gap-2 text-sm font-bold text-gold-600 dark:text-gold-300">All communities <ArrowRight size={16} /></Link>} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((village) => (
              <Link key={village.id} to={`/villages/${village.slug}`} className="surface group overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
                <div className="relative h-44 overflow-hidden bg-forest-800">
                  <img src={village.gallery[0] ? `/photos/${village.gallery[0]}.jpg` : '/photos/landscape-03.jpg'} alt="" className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">{village.kind}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">{village.name}</h3>
                  {village.localName && <p className="mt-0.5 text-sm text-gold-600 dark:text-gold-300">{village.localName}</p>}
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-forest-800/70 dark:text-sand-200/65">{l(village.short)}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600 dark:text-gold-300">Open profile <ArrowRight size={13} /></span>
                </div>
              </Link>
            ))}
            <Link to="/villages" className="surface group flex min-h-[320px] flex-col justify-between overflow-hidden border-dashed p-6 transition hover:-translate-y-1">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500/15 text-gold-600"><Users size={22} /></span>
                <h3 className="mt-5 font-display text-xl font-semibold text-forest-900 dark:text-sand-100">Rural settlements</h3>
                <p className="body-copy mt-3">More localities are documented as residents submit verified details.</p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-gold-600">Browse directory <ArrowRight size={14} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-20 sm:py-28">
        <SectionHeading eyebrow="Discover categories" title={t('home.categories')} description="A complete regional portal — from archaeology and language to schools, healthcare and local enterprise." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = icons[category.icon as keyof typeof icons];
            return (
              <Link key={category.id} to={category.to} className="surface group p-5 transition hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-lift">
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-forest-50 text-forest-700 transition group-hover:bg-gold-500 group-hover:text-forest-950 dark:bg-white/5 dark:text-gold-300"><Icon size={20} /></span>
                <h3 className="text-sm font-bold leading-6 text-forest-900 dark:text-sand-100">{category.label}</h3>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-gold-600 dark:text-gold-300">Explore <ArrowRight size={12} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-forest-900 py-20 text-white sm:py-24">
        <div className="container-page">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-300">Evidence first</p>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">{t('home.stats')}</h2>
            </div>
            <Link to="/district" className="inline-flex items-center gap-2 text-sm font-bold text-gold-300">Administration detail <ArrowRight size={15} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-sand-200/60">{l(stat.label)}</p>
                <p className="mt-4 font-display text-4xl font-semibold text-gold-300">{stat.value}</p>
                <p className="mt-3 text-xs leading-6 text-sand-200/70">{l(stat.detail)}</p>
                <Sources ids={stat.sourceIds} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Updates */}
      <section className="container-page py-20 sm:py-28">
        <SectionHeading eyebrow="Latest updates" title={t('home.updates')} description="Summaries of published reporting and official records. Each item links back to its source." action={<Link to="/news" className="inline-flex items-center gap-2 text-sm font-bold text-gold-600 dark:text-gold-300">All updates <ArrowRight size={16} /></Link>} />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <Link key={article.id} to={`/news/${article.slug}`} className="surface group overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
              <div className="h-48 overflow-hidden">
                <img src={`/photos/${article.image}.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2"><VerificationBadge value={article.verification} /><span className="text-[11px] text-forest-800/50 dark:text-sand-200/50">{article.date}</span></div>
                <h3 className="font-display text-lg font-semibold leading-snug text-forest-900 dark:text-sand-100">{l(article.title)}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-forest-800/70 dark:text-sand-200/65">{l(article.summary)}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Read article <ArrowRight size={13} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Map preview */}
      <section className="border-y border-forest-900/10 bg-sand-100/70 py-20 dark:border-white/10 dark:bg-forest-950/50">
        <div className="container-page">
          <SectionHeading eyebrow="Interactive map" title="Find verified places on the map" description="Only locations backed by a published record are plotted. Balicha is intentionally absent until its coordinates are confirmed." action={<Link to="/map" className="btn-secondary">Open full map <ArrowRight size={15} /></Link>} />
          <MapView height="h-[420px]" />
        </div>
      </section>

      {/* Community */}
      <section className="container-page py-20 sm:py-28">
        <div className="surface relative overflow-hidden p-8 sm:p-12">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="eyebrow mb-3">Community contribution</p>
              <h2 className="section-title">{t('home.community')}</h2>
              <p className="body-copy mt-4 max-w-2xl">{l({ en: 'Residents of Tump, Balicha and every surrounding village are invited to share photographs, oral histories, corrections, institution details and local stories. Every submission is reviewed before it appears on the site.' })}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contribute" className="btn-primary">Submit information <ArrowRight size={16} /></Link>
                <Link to="/gallery" className="btn-secondary">View the gallery</Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['culture-01', 'culture-05', 'kalat-02'].map((photo) => (
                <img key={photo} src={`/photos/${photo}.jpg`} alt="Supplied local photograph; subject to be confirmed" loading="lazy" className="h-28 w-full rounded-xl object-cover sm:h-36" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
