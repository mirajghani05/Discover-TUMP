import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Newspaper } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { BackLink, Breadcrumb, EmptyState, PageHero, SectionHeading, Sources, VerificationBadge } from '@/components/UI';
import { NotFound } from './NotFound';

export function News() {
  const { articles } = useDb();
  const { l } = useI18n();
  useSeo({ title: 'News & Development Updates — Tump District', description: 'Verified news and development updates about Tump District, Balochistan, with publication dates, authors and source references.' });

  return (
    <>
      <PageHero eyebrow="News & updates" title="What is happening in Tump" subtitle="Each item carries a date, author or source, a main image and a reference link. No AI-generated or unverified reporting is presented as news." image="/photos/landscape-03.jpg" />
      <section className="container-page py-16">
        <SectionHeading eyebrow="Latest" title="Published reports and reference notes" />
        {!articles.length ? <EmptyState /> : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...articles].sort((a, b) => b.date.localeCompare(a.date)).map((article) => (
              <Link key={article.id} to={`/news/${article.slug}`} className="surface group overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
                <div className="h-52 overflow-hidden"><img src={`/photos/${article.image}.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2"><VerificationBadge value={article.verification} /><span className="text-[11px] text-forest-800/50 dark:text-sand-200/50">{article.date}</span></div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-300">{article.category}</p>
                  <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-forest-900 dark:text-sand-100">{l(article.title)}</h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-forest-800/70 dark:text-sand-200/65">{l(article.summary)}</p>
                  <p className="mt-4 text-xs text-forest-800/50 dark:text-sand-200/50">Source: {article.author}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Read article <ArrowRight size={13} /></span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const { articles } = useDb();
  const { l } = useI18n();
  const article = articles.find((item) => item.slug === slug);

  useSeo({
    title: article ? l(article.title) : 'Page not found',
    description: article ? l(article.summary) : undefined,
    jsonLd: article ? { '@type': 'NewsArticle', headline: l(article.title), datePublished: article.date, author: article.author } : undefined,
  });

  if (!article) return <NotFound />;

  return (
    <>
      <PageHero eyebrow={article.category} title={l(article.title)} subtitle={l(article.summary)} image={`/photos/${article.image}.jpg`} />
      <section className="container-page py-12">
        <Breadcrumb items={[{ label: 'News', to: '/news' }, { label: l(article.title) }]} />
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-xs font-semibold text-forest-800/60 dark:text-sand-200/60">
            <span className="flex items-center gap-1.5"><CalendarDays size={14} /> {article.date}</span>
            <span className="flex items-center gap-1.5"><Newspaper size={14} /> {article.author}</span>
            <VerificationBadge value={article.verification} />
          </div>
          <img src={`/photos/${article.image}.jpg`} alt={l(article.title)} className="mb-8 h-72 w-full rounded-2xl object-cover shadow-soft" />
          <div className="surface p-8 sm:p-10">
            {article.body.map((paragraph, index) => <p key={index} className={`body-copy ${index ? 'mt-5' : ''}`}>{l(paragraph)}</p>)}
            <Sources ids={article.sourceIds} />
          </div>
          <div className="mt-8 flex flex-wrap justify-between gap-4">
            <BackLink to="/news" label="All updates" />
            <Link to="/news" className="inline-flex items-center gap-1 text-sm font-bold text-gold-600">More news <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
