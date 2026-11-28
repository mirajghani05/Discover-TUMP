import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Database, FileClock, LayoutDashboard, LogOut, Pencil, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuth, type Role } from '@/lib/auth';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { useDb, type Db, type Resource } from '@/data/store';
import { Loading, PageHero, VerificationBadge } from '@/components/UI';
import type { Submission } from '@/types';
import { NotFound } from './NotFound';

type Tab = 'overview' | 'submissions' | Resource;

const managed: Array<{ id: Resource; label: string; description: string }> = [
  { id: 'villages', label: 'Villages', description: 'Add village profiles, including Balicha and reported settlements.' },
  { id: 'listings', label: 'Directory records', description: 'Schools, health facilities and businesses (set the “directory” field).' },
  { id: 'articles', label: 'News & articles', description: 'Published reports and heritage reference notes.' },
  { id: 'photos', label: 'Photographs', description: 'Image captions, categories, credits and permissions.' },
  { id: 'mapPoints', label: 'Map locations', description: 'Only records with verified coordinates.' },
  { id: 'stats', label: 'Statistics', description: 'Figures with census year and source IDs.' },
  { id: 'culture', label: 'Cultural articles', description: 'Community-reviewed cultural content.' },
  { id: 'timeline', label: 'Timeline', description: 'Dated historical and administrative milestones.' },
];

function template(resource: Resource): Record<string, unknown> {
  const id = `new-${Date.now().toString(36)}`;
  const base = { id, sourceIds: [] };
  switch (resource) {
    case 'villages': return { ...base, slug: id, name: 'New village', kind: 'village', status: 'unverified', short: { en: 'Short verified description.' }, sections: [{ id: 'overview', title: { en: 'Overview' }, body: { en: 'Information not yet verified.' }, verification: 'unverified', requested: true }], gallery: [], updated: new Date().toISOString().slice(0, 10) };
    case 'listings': return { ...base, slug: id, name: 'New record', directory: 'education', category: 'Government school', location: 'Tump region', services: [], status: 'unverified' };
    case 'articles': return { ...base, slug: id, title: { en: 'New article' }, date: new Date().toISOString().slice(0, 10), author: 'Discover Tump', category: 'Community', image: 'landscape-01', summary: { en: 'Short summary.' }, body: [{ en: 'Article text.' }], verification: 'community' };
    case 'photos': return { ...base, id: `p-${Date.now()}`, src: '/photos/landscape-01.jpg', title: 'New photograph', category: 'landscape', caption: 'Caption and permission record.', credit: 'Project contributor', verification: 'community' };
    case 'mapPoints': return { ...base, name: 'New mapped place', category: 'village', coordinates: [26.096935, 62.365363], detail: 'Verified detail and source.', sourceId: 'osm-tump' };
    case 'stats': return { ...base, id: `stat-${Date.now()}`, label: { en: 'New statistic' }, value: '—', detail: { en: 'Year and geographic level.' }, year: '2026' };
    case 'culture': return { ...base, title: { en: 'New cultural note' }, body: { en: 'Verified description.' }, verification: 'community' };
    case 'timeline': return { ...base, date: '2026', title: { en: 'New event' }, body: { en: 'Verified description.' }, verification: 'community' };
    default: return base;
  }
}

function LoginPanel() {
  const auth = useAuth();
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const demo = async (role: Role) => {
    auth.loginDemo(role);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await auth.login(email, password);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="container-page py-16">
      <div className="mx-auto max-w-lg">
        <div className="surface p-8 sm:p-10">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500/15 text-gold-600"><ShieldCheck size={22} /></span>
          <h1 className="mt-5 font-display text-3xl font-semibold text-forest-900 dark:text-sand-100">Administrator sign in</h1>
          <p className="body-copy mt-3">{t('admin.demo')}</p>
          {auth.remote ? (
            <form onSubmit={submit} className="mt-7 space-y-4">
              <div><label className="label" htmlFor="admin-email">Email</label><input id="admin-email" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div><label className="label" htmlFor="admin-password">Password</label><input id="admin-password" type="password" required className="input" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
              {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800 dark:bg-red-500/10 dark:text-red-200" role="alert">{error}</p>}
              <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
              <p className="text-xs leading-6 text-forest-800/55 dark:text-sand-200/55">Credentials are held by the API and are never bundled in the frontend.</p>
            </form>
          ) : (
            <div className="mt-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-600">Choose a local demo role</p>
              {([['super-admin', 'Super Admin — full access'], ['editor', 'Editor — content and moderation'], ['community-contributor', 'Community Contributor — limited access']] as Array<[Role, string]>).map(([role, label]) => (
                <button key={role} type="button" onClick={() => void demo(role)} className="flex w-full items-center justify-between rounded-xl border border-forest-900/10 px-4 py-3 text-left text-sm font-semibold text-forest-900 hover:border-gold-400 dark:border-white/10 dark:text-sand-100">{label}<span>→</span></button>
              ))}
              <p className="pt-2 text-xs leading-6 text-forest-800/55 dark:text-sand-200/55">Local demo data is stored in this browser only. Configure <code>VITE_API_URL</code> and the Express API for real authentication.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SubmissionReview() {
  const db = useDb();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState('');

  const decide = async (item: Submission, status: Submission['status']) => {
    setBusy(item.id);
    setError('');
    try {
      await api.setSubmissionStatus(item.id, status);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not update submission.');
    } finally {
      setBusy(null);
    }
  };

  if (!db.submissions.length) return <Loading label="No submissions yet — new contributions will appear here for review." />;
  return (
    <div className="space-y-3">
      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800 dark:bg-red-500/10 dark:text-red-200" role="alert">{error}</p>}
      {db.submissions.map((item) => (
        <article key={item.id} className="surface p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-100">{item.type}</h3><p className="mt-1 text-xs text-forest-800/55 dark:text-sand-200/55">{new Date(item.createdAt).toLocaleString()} · {item.name} · {item.contact} · {item.location || 'No location given'}</p></div>
            <VerificationBadge value={item.status === 'pending' ? 'unverified' : item.status === 'approved' ? 'official' : 'community'} />
          </div>
          <p className="body-copy mt-3 whitespace-pre-wrap text-sm">{item.message}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn-primary text-xs" disabled={busy === item.id} onClick={() => void decide(item, 'approved')}><Check size={14} /> Mark reviewed</button>
            <button type="button" className="btn-secondary text-xs" disabled={busy === item.id} onClick={() => void decide(item, 'rejected')}><X size={14} /> Reject</button>
            <span className="self-center text-[11px] text-forest-800/50 dark:text-sand-200/50">Approval marks review only; publication requires a verified record.</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function ResourceManager({ resource, label, description }: { resource: Resource; label: string; description: string }) {
  const db = useDb();
  const records = db[resource] as unknown as Array<Record<string, unknown>>;
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const current = records.find((item) => item.id === selected);

  useEffect(() => {
    if (current && selected) setDraft(JSON.stringify(current, null, 2));
  }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  const startNew = () => {
    setSelected('new');
    setDraft(JSON.stringify(template(resource), null, 2));
    setError('');
  };

  const save = async () => {
    setBusy(true);
    setError('');
    try {
      const parsed = JSON.parse(draft) as Record<string, unknown>;
      if (!parsed.id || typeof parsed.id !== 'string') throw new Error('A string “id” is required.');
      await api.save(resource, parsed as unknown as Db[Resource][number]);
      setSelected(null);
      setDraft('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Invalid JSON.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm('Delete this record? This cannot be undone.')) return;
    setBusy(true);
    try { await api.remove(resource, id); setSelected(null); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Delete failed.'); }
    finally { setBusy(false); }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-100">{label}</h2><p className="body-copy mt-1 text-sm">{description}</p></div>
        <button type="button" className="btn-primary text-xs" onClick={startNew}><Plus size={14} /> Add new</button>
      </div>
      {(selected || current) && (
        <div className="surface mb-6 p-5">
          <label className="label" htmlFor="json-editor">Record JSON — edit values and save</label>
          <textarea id="json-editor" rows={15} className="input font-mono text-xs leading-6" value={draft} onChange={(event) => setDraft(event.target.value)} />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" className="btn-primary text-xs" onClick={() => void save()} disabled={busy}>{busy ? 'Saving…' : 'Save record'}</button>
            <button type="button" className="btn-secondary text-xs" onClick={() => { setSelected(null); setDraft(''); }}>Cancel</button>
            {busy && <Loading />}
          </div>
        </div>
      )}
      {error && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-800 dark:bg-red-500/10 dark:text-red-200" role="alert">{error}</p>}
      <div className="space-y-2">
        {records.map((item) => (
          <div key={String(item.id)} className="surface flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0"><p className="truncate text-sm font-bold text-forest-900 dark:text-sand-100">{String(item.name ?? item.title ?? item.label ?? item.id)}</p><p className="text-[11px] text-forest-800/50 dark:text-sand-200/50">id: {String(item.id)}</p></div>
            <div className="flex gap-2">
              <button type="button" className="chip" onClick={() => { setSelected(String(item.id)); setDraft(JSON.stringify(item, null, 2)); }}><Pencil size={12} /> Edit</button>
              <button type="button" className="chip hover:border-red-400 hover:text-red-600" onClick={() => void remove(String(item.id))}><Trash2 size={12} /> Delete</button>
            </div>
          </div>
        ))}
        {!records.length && <Loading label="No records in this collection yet. Add one above." />}
      </div>
    </div>
  );
}

export function Admin() {
  const auth = useAuth();
  const db = useDb();
  const [tab, setTab] = useState<Tab>('overview');
  const { t } = useI18n();
  const userKey = auth.user ? `${auth.user.email}:${auth.user.role}:${Boolean(auth.user.demo)}` : '';

  useSeo({ title: 'Administrator dashboard', description: 'Secure content and community submission management for Discover Tump.' });

  useEffect(() => {
    setTab('overview');
  }, [userKey]);

  const counts = useMemo(() => ({
    villages: db.villages.length, listings: db.listings.length, articles: db.articles.length,
    photos: db.photos.length, mapPoints: db.mapPoints.length, submissions: db.submissions.filter((item) => item.status === 'pending').length,
  }), [db]);

  if (!auth.user) return <><PageHero eyebrow="Administration" title={t('admin.title')} subtitle={t('admin.subtitle')} /><LoginPanel /></>;
  if (!auth.can(['super-admin', 'editor', 'community-contributor'])) return <NotFound />;

  const canManage = auth.can(['super-admin', 'editor']);
  const active = managed.find((item) => item.id === tab);

  return (
    <>
      <PageHero eyebrow={`${auth.user.demo ? 'Local demo' : 'Authenticated'} · ${auth.user.role}`} title={t('admin.title')} subtitle={t('admin.subtitle')} />
      <section className="container-page py-12">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="space-y-1">
            <button type="button" onClick={() => setTab('overview')} className={`flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold ${tab === 'overview' ? 'bg-forest-900 text-white' : 'surface text-forest-800 dark:text-sand-100'}`}><LayoutDashboard size={16} /> Overview</button>
            <button type="button" onClick={() => setTab('submissions')} className={`flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold ${tab === 'submissions' ? 'bg-forest-900 text-white' : 'surface text-forest-800 dark:text-sand-100'}`}><FileClock size={16} /> Submissions <span className="ml-auto rounded-full bg-gold-500 px-2 text-[10px] text-forest-950">{counts.submissions}</span></button>
            {canManage && managed.map((item) => (
              <button key={item.id} type="button" onClick={() => setTab(item.id)} className={`flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold ${tab === item.id ? 'bg-forest-900 text-white' : 'surface text-forest-800 dark:text-sand-100'}`}><Database size={16} /> {item.label}</button>
            ))}
            <button type="button" onClick={auth.logout} className="mt-4 flex w-full items-center gap-2 rounded-xl border border-red-500/20 px-4 py-3 text-left text-sm font-semibold text-red-700 dark:text-red-300"><LogOut size={16} /> Sign out</button>
          </aside>

          <div>
            {auth.user.demo && <p className="verification-note mb-6">Local demo mode: records are stored in this browser only. No production credentials or secrets exist in the frontend bundle.</p>}
            {tab === 'overview' && (
              <div>
                <h2 className="section-title">Dashboard overview</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {Object.entries(counts).map(([label, value]) => (
                    <div key={label} className="surface p-6"><p className="text-xs font-bold uppercase tracking-wider text-forest-800/50 dark:text-sand-200/50">{label}</p><p className="mt-3 font-display text-3xl font-semibold text-gold-600">{value}</p></div>
                  ))}
                </div>
                <div className="surface mt-6 p-6">
                  <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-100">Permissions</h3>
                  <p className="body-copy mt-2 text-sm">Signed in as <strong>{auth.user.email}</strong> with role <strong>{auth.user.role}</strong>. {canManage ? 'Content management and moderation are enabled.' : 'Community Contributor access can review submissions but cannot change published records.'}</p>
                  <Link to="/contribute" className="mt-3 inline-block text-xs font-bold text-gold-600">Open public contribution form →</Link>
                </div>
              </div>
            )}
            {tab === 'submissions' && <><h2 className="section-title mb-6">Community submissions</h2><SubmissionReview /></>}
            {canManage && active && <ResourceManager resource={active.id} label={active.label} description={active.description} />}
          </div>
        </div>
      </section>
    </>
  );
}
