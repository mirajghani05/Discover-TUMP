import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { VerificationBadge } from './UI';
import type { Photo } from '@/types';

const filters: Array<Photo['category'] | 'all'> = ['all', 'landscape', 'heritage', 'culture', 'village', 'community', 'agriculture'];

export function PhotoGallery() {
  const { photos } = useDb();
  const { t } = useI18n();
  const [filter, setFilter] = useState<Photo['category'] | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = photos.filter((photo) => filter === 'all' || photo.category === filter);
  const active = activeIndex === null ? null : visible[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index === null ? null : (index + 1) % visible.length));
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index === null ? null : (index - 1 + visible.length) % visible.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, visible.length]);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button key={item} type="button" onClick={() => { setFilter(item); setActiveIndex(null); }}
            className={`chip capitalize transition ${filter === item ? 'border-gold-500/60 bg-gold-500/15 text-gold-700 dark:text-gold-300' : ''}`}>
            {item === 'all' ? t('filter.all') : item}
          </button>
        ))}
      </div>

      {!visible.length ? (
        <p className="body-copy">{t('common.noResults')}</p>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {visible.map((photo, index) => (
            <button key={photo.id} type="button" onClick={() => setActiveIndex(index)} className="group relative block w-full overflow-hidden rounded-2xl bg-sand-200 text-left dark:bg-forest-900">
              <img src={photo.src} alt={photo.title} loading="lazy" className="w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-gold-300">{photo.category}</span>
                <span className="block font-display text-base font-semibold text-white">{photo.title}</span>
                <span className="mt-1 flex items-center gap-1 text-[11px] text-sand-200/70"><Maximize2 size={11} /> View caption & full screen</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {active && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-forest-950/95 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label={active.title}>
          <button type="button" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => setActiveIndex(null)} aria-label={t('common.close')}>
            <X size={20} />
          </button>
          {visible.length > 1 && (
            <>
              <button type="button" className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-8" onClick={() => setActiveIndex((index) => (index === null ? null : (index - 1 + visible.length) % visible.length))} aria-label="Previous image"><ChevronLeft size={22} /></button>
              <button type="button" className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-8" onClick={() => setActiveIndex((index) => (index === null ? null : (index + 1) % visible.length))} aria-label="Next image"><ChevronRight size={22} /></button>
            </>
          )}
          <div className="flex max-h-full w-full max-w-5xl flex-col items-center gap-4">
            <img src={active.src} alt={active.title} className="max-h-[74vh] w-auto max-w-full rounded-xl object-contain shadow-2xl" />
            <div className="w-full max-w-3xl text-center text-sand-100">
              <h3 className="font-display text-xl font-semibold">{active.title}</h3>
              <p className="mt-1 text-sm text-sand-200/70">{active.caption}</p>
              <p className="mt-2 text-xs text-gold-300">Credit: {active.credit} · {visible.length && activeIndex !== null ? `${activeIndex + 1} / ${visible.length}` : ''}</p>
              <div className="mt-3 flex justify-center"><VerificationBadge value={active.verification} /></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
