import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, BadgeCheck, Clock3, ExternalLink, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { sourceMap } from '@/data/sources';
import type { Verification } from '@/types';

export function Breadcrumb({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-forest-800/55 dark:text-sand-200/55">
      <Link to="/" className="hover:text-gold-600">Home</Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-2">
          <span>/</span>
          {item.to ? <Link to={item.to} className="hover:text-gold-600">{item.label}</Link> : <span className="text-forest-900 dark:text-sand-100">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({ eyebrow, title, subtitle, image, children }: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-950">
      {image && <img src={image} alt="" aria-hidden="true" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
      <div className="absolute inset-0 bg-gradient-to-br from-forest-950 via-forest-950/90 to-forest-800/70" />
      <div className="container-page relative py-16 sm:py-24">
        <Breadcrumb items={[{ label: title }]} />
        <p className="eyebrow mb-4 text-gold-300">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="mt-6 max-w-2xl text-base leading-8 text-sand-200/75 sm:text-lg">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
      <div className="absolute -bottom-1 left-0 right-0 h-10 bg-[var(--page)]" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }} />
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, action }: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
      <div className="max-w-3xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="body-copy mt-3">{description}</p>}
      </div>
      {action}
    </div>
  );
}

const verificationStyles: Record<Verification, string> = {
  official: 'border-emerald-500/25 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200',
  census: 'border-sky-500/25 bg-sky-50 text-sky-800 dark:bg-sky-500/10 dark:text-sky-200',
  news: 'border-blue-500/25 bg-blue-50 text-blue-800 dark:bg-blue-500/10 dark:text-blue-200',
  academic: 'border-violet-500/25 bg-violet-50 text-violet-800 dark:bg-violet-500/10 dark:text-violet-200',
  community: 'border-amber-500/25 bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200',
  unverified: 'border-sand-400/40 bg-sand-100 text-sand-800 dark:bg-white/5 dark:text-sand-200',
};

export function VerificationBadge({ value }: { value: Verification }) {
  const labels: Record<Verification, string> = {
    official: 'Official record', census: 'Census 2023', news: 'Reported', academic: 'Academic source', community: 'Community-submitted', unverified: 'Not verified',
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${verificationStyles[value]}`}>
    {value === 'unverified' ? <Clock3 size={12} /> : <BadgeCheck size={12} />}{labels[value]}
  </span>;
}

export function Sources({ ids }: { ids: string[] }) {
  const { t } = useI18n();
  if (!ids.length) return null;
  return (
    <div className="mt-6 border-t border-forest-900/10 pt-4 dark:border-white/10">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-forest-800/50 dark:text-sand-200/50">{t('common.sources')}</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {ids.map((id) => {
          const source = sourceMap[id];
          if (!source) return null;
          return (
            <li key={id}>
              <a href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 underline decoration-gold-500/50 underline-offset-4 hover:text-gold-600 dark:text-sand-200">
                {source.organisation} · {source.title} <ExternalLink size={11} />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function EmptyState({ title, description, action }: { title?: string; description?: string; action?: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="surface flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-sand-100 text-gold-600 dark:bg-white/10 dark:text-gold-300"><AlertCircle size={22} /></span>
      <h3 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-100">{title ?? t('common.noResults')}</h3>
      <p className="body-copy mx-auto mt-2 max-w-lg">{description ?? 'Information not yet verified. Verified records will appear here as they are reviewed.'}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Loading({ label }: { label?: string }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-3 rounded-xl bg-sand-100 px-4 py-3 text-sm font-semibold text-forest-800 dark:bg-white/5 dark:text-sand-100" role="status">
      <Loader2 size={16} className="animate-spin text-gold-600" /> {label ?? t('common.loading')}
    </div>
  );
}

export function BackLink({ to, label }: { to: string; label: string }) {
  return <Link to={to} className="inline-flex items-center gap-2 text-sm font-bold text-forest-700 hover:text-gold-600 dark:text-gold-300"><ArrowLeft size={16} /> {label}</Link>;
}

export function ForwardLink({ to, label }: { to: string; label: string }) {
  return <Link to={to} className="inline-flex items-center gap-2 text-sm font-bold text-forest-700 hover:text-gold-600 dark:text-gold-300">{label} <ArrowRight size={16} /></Link>;
}
