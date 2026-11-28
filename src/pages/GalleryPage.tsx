import { Link } from 'react-router-dom';
import { Camera, Upload } from 'lucide-react';
import { PhotoGallery } from '@/components/PhotoGallery';
import { PageHero } from '@/components/UI';
import { useSeo } from '@/lib/seo';

export function GalleryPage() {
  useSeo({ title: 'Photo Gallery — Tump, Balicha and Makran', description: 'Photographs from the supplied local collection: landscapes, heritage, culture and communities. Captions and permissions await community confirmation.' });
  return (
    <>
      <PageHero eyebrow="Photo & video gallery" title="Tump through the lens" subtitle="Browse the supplied local collection by category, open any image full-screen, and help us confirm its subject and credit." image="/photos/culture-04.jpg" />
      <section className="container-page py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-500/20 bg-amber-50/70 p-5 dark:bg-amber-500/10">
          <p className="flex items-start gap-3 text-xs leading-6 text-amber-900 dark:text-amber-100"><Camera size={17} className="mt-0.5 shrink-0" /> These photographs were supplied with the project. Exact subjects, photographers and publication permissions are still being confirmed, so captions are deliberately cautious.</p>
          <Link to="/contribute" className="btn-primary text-xs"><Upload size={14} /> Submit a photograph</Link>
        </div>
        <PhotoGallery />
      </section>
    </>
  );
}
