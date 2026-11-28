import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useSeo } from '@/lib/seo';

export function NotFound() {
  useSeo({ title: 'Page not found', description: 'The requested Discover Tump page could not be found.' });
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Compass size={28} /></span>
      <p className="eyebrow mt-6">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-forest-900 dark:text-sand-100">This page has not been documented</h1>
      <p className="body-copy mt-4 max-w-lg">The address may have changed, or the record has not yet been verified. Return home or search the portal.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary"><ArrowLeft size={15} /> Back to homepage</Link>
        <Link to="/search" className="btn-secondary">Search the portal</Link>
      </div>
    </section>
  );
}
