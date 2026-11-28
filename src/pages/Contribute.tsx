import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock3, Flag, Send, ShieldCheck } from 'lucide-react';
import { api } from '@/lib/api';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { Loading, PageHero } from '@/components/UI';

const types = [
  'Village information', 'Historical information', 'Photograph', 'Video', 'School information',
  'Hospital information', 'Business listing', 'Correction', 'Local story', 'Report a concern',
];

export function Contribute() {
  const { t } = useI18n();
  const [type, setType] = useState(types[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  useSeo({ title: 'Contribute to Discover Tump — community submissions', description: 'Share village information, history, photographs, corrections and local stories. All submissions enter an administrator review queue before publication.' });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!consent) {
      setError('Please confirm that you have the right to share this information and that it may be reviewed for publication.');
      setState('error');
      return;
    }
    setState('saving');
    setError('');
    try {
      await api.submit({ type, name, contact, message, location });
      setState('done');
      setMessage('');
      setConsent(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Submission could not be saved.');
      setState('error');
    }
  };

  return (
    <>
      <PageHero eyebrow="Community contribution" title={t('contribute.title')} subtitle="Help build a fair record of Tump, Balicha and every surrounding community. Your submission is reviewed before it appears anywhere on the site." image="/photos/culture-01.jpg" />
      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="surface p-7 sm:p-9">
            {state === 'done' ? (
              <div className="py-12 text-center">
                <CheckCircle2 size={42} className="mx-auto text-emerald-500" />
                <h2 className="mt-5 font-display text-2xl font-semibold text-forest-900 dark:text-sand-100">Thank you — your submission is in the review queue</h2>
                <p className="body-copy mx-auto mt-3 max-w-xl">Nothing is published automatically. An administrator will check the details, evidence and permissions before adding them to a profile or directory.</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button type="button" className="btn-primary" onClick={() => setState('idle')}>Submit another</button>
                  <Link to="/villages" className="btn-secondary">Browse villages</Link>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <label className="label" htmlFor="type">What are you sharing?</label>
                  <select id="type" value={type} onChange={(event) => setType(event.target.value)} className="input">{types.map((item) => <option key={item}>{item}</option>)}</select>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label className="label" htmlFor="name">Your name</label><input id="name" required value={name} onChange={(event) => setName(event.target.value)} className="input" placeholder="Full name" /></div>
                  <div><label className="label" htmlFor="contact">Contact (email or phone)</label><input id="contact" required value={contact} onChange={(event) => setContact(event.target.value)} className="input" placeholder="For verification only" /></div>
                </div>
                <div><label className="label" htmlFor="location">Village / location</label><input id="location" value={location} onChange={(event) => setLocation(event.target.value)} className="input" placeholder="e.g. Balicha, Tump region" /></div>
                <div><label className="label" htmlFor="message">Details</label><textarea id="message" required minLength={12} rows={7} value={message} onChange={(event) => setMessage(event.target.value)} className="input" placeholder="Include names, dates, sources or a description of the photograph. Do not include private information about others without permission." /></div>
                <label className="flex items-start gap-3 text-xs leading-6 text-forest-800/70 dark:text-sand-200/70">
                  <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 h-4 w-4 accent-gold-500" />
                  I have the right to share this material, and I agree that it may be reviewed for publication with appropriate attribution.
                </label>
                {state === 'error' && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 dark:bg-red-500/10 dark:text-red-200" role="alert">{error}</p>}
                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" className="btn-primary" disabled={state === 'saving'}><Send size={15} /> Submit for review</button>
                  {state === 'saving' && <Loading label="Saving submission…" />}
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-5">
            <div className="surface p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><ShieldCheck size={18} className="text-gold-600" /> Moderation</h2>
              <p className="body-copy mt-2 text-sm">{t('contribute.note')} Submissions are stored in the administrator review queue. Contact details are used for verification and are not published.</p>
            </div>
            <div className="surface p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><Clock3 size={18} className="text-gold-600" /> What helps us verify</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-forest-800/70 dark:text-sand-200/65">
                <li>• Full name and spelling in English and Urdu/Balochi where known</li>
                <li>• Exact village or landmark location</li>
                <li>• Date, event or source document</li>
                <li>• Photographer credit and permission</li>
              </ul>
            </div>
            <div className="surface p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><Flag size={18} className="text-gold-600" /> Reporting</h2>
              <p className="body-copy mt-2 text-sm">Choose “Report a concern” to flag incorrect information, copyright issues or sensitive material for administrator review.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
