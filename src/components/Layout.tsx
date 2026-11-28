import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown, Globe2, Instagram, Languages, Mail, MapPin, Menu, Moon, Search, Sun, X,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import type { Lang } from '@/types';

const primary = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/villages', key: 'nav.villages' },
  { to: '/history', key: 'nav.history' },
  { to: '/culture', key: 'nav.culture' },
];

const discover = [
  { to: '/geography', label: 'Nature & Geography' },
  { to: '/agriculture', label: 'Agriculture & Economy' },
  { to: '/education', label: 'Education Directory' },
  { to: '/healthcare', label: 'Healthcare Directory' },
  { to: '/tourism', label: 'Places to Explore' },
  { to: '/district', label: 'Tump District' },
  { to: '/businesses', label: 'Local Businesses' },
  { to: '/news', label: 'News & Updates' },
  { to: '/map', label: 'Interactive Map' },
  { to: '/gallery', label: 'Photo Gallery' },
];

function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Discover Tump home">
      <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-forest-900 text-gold-300 shadow-soft">
        <span className="absolute inset-0 bg-gradient-to-br from-forest-600/40 to-transparent" />
        <svg viewBox="0 0 40 40" className="relative h-8 w-8" fill="none" aria-hidden="true">
          <path d="M4 30 15 15l7 9 5-6 9 12H4Z" fill="currentColor" opacity=".9" />
          <circle cx="28" cy="10" r="4" fill="#E9DFCB" />
          <path d="M7 33h26" stroke="#E9DFCB" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-semibold text-forest-900 dark:text-sand-100">Discover Tump</span>
        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-300">Heart of Makran</span>
      </span>
    </Link>
  );
}

function ThemeButton({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid h-10 w-10 place-items-center rounded-full border border-forest-900/10 text-forest-800 transition hover:bg-sand-100 dark:border-white/15 dark:text-sand-100 dark:hover:bg-white/10"
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t, lang, setLang } = useI18n();
  const location = useLocation();
  const [menu, setMenu] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('discover-tump-theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('discover-tump-theme', dark ? 'dark' : 'light'); } catch { /* storage unavailable */ }
  }, [dark]);

  useEffect(() => {
    setMenu(false);
    setDiscoverOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-semibold transition ${isActive ? 'text-gold-600 dark:text-gold-300' : 'text-forest-800/75 hover:text-forest-900 dark:text-sand-200/70 dark:hover:text-white'}`;

  return (
    <div className="min-h-screen bg-[var(--page)]">
      <header className="sticky top-0 z-50 border-b border-forest-900/10 bg-sand-50/90 backdrop-blur-xl dark:border-white/10 dark:bg-forest-950/90">
        <div className="container-page flex h-20 items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {primary.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {t(item.key)}
              </NavLink>
            ))}
            <div className="relative" onMouseEnter={() => setDiscoverOpen(true)} onMouseLeave={() => setDiscoverOpen(false)}>
              <button
                type="button"
                className="flex items-center gap-1 py-2 text-sm font-semibold text-forest-800/75 transition hover:text-forest-900 dark:text-sand-200/70 dark:hover:text-white"
                onClick={() => setDiscoverOpen((open) => !open)}
                aria-expanded={discoverOpen}
              >
                {t('nav.discover')} <ChevronDown size={15} className={discoverOpen ? 'rotate-180 transition' : 'transition'} />
              </button>
              {discoverOpen && (
                <div className="absolute right-0 top-full w-64 rounded-2xl border border-forest-900/10 bg-white p-2 shadow-lift dark:border-white/10 dark:bg-forest-900">
                  {discover.map((item) => (
                    <Link key={item.to} to={item.to} className="block rounded-xl px-3 py-2 text-sm font-medium text-forest-800 hover:bg-sand-100 dark:text-sand-100 dark:hover:bg-white/10">
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/contribute" className={linkClass}>{t('nav.contribute')}</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/search" className="grid h-10 w-10 place-items-center rounded-full border border-forest-900/10 text-forest-800 transition hover:bg-sand-100 dark:border-white/15 dark:text-sand-100 dark:hover:bg-white/10" aria-label={t('nav.search')}>
              <Search size={17} />
            </Link>
            <div className="hidden items-center gap-2 rounded-full border border-forest-900/10 px-2 py-1.5 dark:border-white/15 sm:flex">
              <Languages size={15} className="text-gold-600" aria-hidden="true" />
              <select
                value={lang}
                onChange={(event) => setLang(event.target.value as Lang)}
                className="bg-transparent text-xs font-bold uppercase text-forest-800 focus:outline-none dark:text-sand-100"
                aria-label="Choose language"
              >
                <option value="en" className="text-forest-900">English</option>
                <option value="ur" className="text-forest-900">اردو</option>
                <option value="bal" className="text-forest-900">Balochi</option>
              </select>
            </div>
            <ThemeButton dark={dark} toggle={() => setDark((value) => !value)} />
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-forest-900/10 text-forest-800 dark:border-white/15 dark:text-sand-100 lg:hidden" onClick={() => setMenu((value) => !value)} aria-label="Toggle menu" aria-expanded={menu}>
              {menu ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {menu && (
          <div className="border-t border-forest-900/10 bg-sand-50 px-5 py-4 dark:border-white/10 dark:bg-forest-950 lg:hidden">
            <div className="grid gap-1">
              {[...primary, { to: '/contribute', key: 'nav.contribute' }].map((item) => (
                <Link key={item.to} to={item.to} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-forest-800 hover:bg-sand-100 dark:text-sand-100 dark:hover:bg-white/10">
                  {t(item.key)}
                </Link>
              ))}
              <div className="my-2 border-t border-forest-900/10 dark:border-white/10" />
              {discover.map((item) => (
                <Link key={item.to} to={item.to} className="rounded-xl px-3 py-2.5 text-sm text-forest-800/80 hover:bg-sand-100 dark:text-sand-200 dark:hover:bg-white/10">
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex items-center gap-2 px-3">
                <Globe2 size={16} className="text-gold-600" />
                <select value={lang} onChange={(event) => setLang(event.target.value as Lang)} className="rounded-lg border border-forest-900/15 bg-transparent px-2 py-2 text-xs dark:border-white/15" aria-label="Choose language">
                  <option value="en">English</option>
                  <option value="ur">اردو</option>
                  <option value="bal">Balochi</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">{children}</main>

      <footer className="mt-24 border-t border-forest-900/10 bg-forest-950 text-sand-200 dark:border-white/10">
        <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-500 text-forest-950">
                <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" aria-hidden="true"><path d="M4 30 15 15l7 9 5-6 9 12H4Z" fill="currentColor" /><circle cx="28" cy="10" r="4" fill="#0E2A22" /></svg>
              </span>
              <span className="font-display text-xl font-semibold text-white">Discover Tump</span>
            </div>
            <p className="max-w-sm text-sm leading-7 text-sand-200/65">{t('footer.tagline')}<br />{t('hero.tagline')}</p>
            <p className="mt-5 text-xs text-sand-200/45">{t('footer.research')} · Tump, Balochistan, Pakistan</p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Explore</h3>
            <ul className="space-y-2.5 text-sm text-sand-200/70">
              <li><Link to="/villages" className="hover:text-gold-300">Villages & communities</Link></li>
              <li><Link to="/history" className="hover:text-gold-300">History & heritage</Link></li>
              <li><Link to="/culture" className="hover:text-gold-300">Culture & traditions</Link></li>
              <li><Link to="/map" className="hover:text-gold-300">Interactive map</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-300">Photography</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Community</h3>
            <ul className="space-y-2.5 text-sm text-sand-200/70">
              <li><Link to="/contribute" className="hover:text-gold-300">Submit information</Link></li>
              <li><Link to="/news" className="hover:text-gold-300">News & updates</Link></li>
              <li><Link to="/district" className="hover:text-gold-300">District administration</Link></li>
              <li><Link to="/admin" className="hover:text-gold-300">Administrator access</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Sources & contact</h3>
            <ul className="space-y-3 text-sm text-sand-200/70">
              <li><a href="https://www.pbs.gov.pk/result-excel/" target="_blank" rel="noreferrer" className="hover:text-gold-300">Pakistan Bureau of Statistics ↗</a></li>
              <li><a href="https://doam.gov.pk/public/sites/8683" target="_blank" rel="noreferrer" className="hover:text-gold-300">DOAM — Tump Qalat ↗</a></li>
              <li><a href="https://www.radio.gov.pk/12-05-2026/tump-enters-new-era-of-development-after-becoming-district" target="_blank" rel="noreferrer" className="hover:text-gold-300">Radio Pakistan ↗</a></li>
              <li className="flex items-start gap-2 pt-1"><MapPin size={15} className="mt-1 shrink-0 text-gold-400" /> Tump, Makran, Balochistan</li>
              <li className="flex items-start gap-2"><Mail size={15} className="mt-1 shrink-0 text-gold-400" /> Use the contribution form for verified submissions</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-sand-200/50">
            <span>© {new Date().getFullYear()} Discover Tump. Built for the communities of the Tump region.</span>
            <span>Made with ❤️ by Miraj Ghani</span>
            <span className="flex items-center gap-3">
              <span>OpenStreetMap contributors · ODbL</span>
              <Instagram size={14} aria-hidden="true" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
