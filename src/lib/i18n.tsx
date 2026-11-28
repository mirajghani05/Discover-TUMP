import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Localized } from '@/types';

const dictionary: Record<string, Partial<Record<Lang, string>>> = {
  'nav.home': { en: 'Home', ur: 'صفحۂ اول' },
  'nav.villages': { en: 'Villages', ur: 'گاؤں' },
  'nav.history': { en: 'History', ur: 'تاریخ' },
  'nav.culture': { en: 'Culture', ur: 'ثقافت' },
  'nav.geography': { en: 'Geography', ur: 'جغرافیہ' },
  'nav.discover': { en: 'Discover', ur: 'دیکھیں' },
  'nav.news': { en: 'News', ur: 'خبریں' },
  'nav.map': { en: 'Map', ur: 'نقشہ' },
  'nav.gallery': { en: 'Gallery', ur: 'گیلری' },
  'nav.contribute': { en: 'Contribute', ur: 'شرکت' },
  'nav.admin': { en: 'Admin', ur: 'انتظامیہ' },
  'nav.search': { en: 'Search', ur: 'تلاش' },
  'common.explore': { en: 'Explore', ur: 'دیکھیں' },
  'common.viewAll': { en: 'View all', ur: 'سب دیکھیں' },
  'common.learnMore': { en: 'Learn more', ur: 'مزید جانیں' },
  'common.source': { en: 'Source', ur: 'ماخذ' },
  'common.sources': { en: 'Sources', ur: 'ماخذ' },
  'common.verified': { en: 'Verified', ur: 'تصدیق شدہ' },
  'common.notVerified': { en: 'Information not yet verified', ur: 'Information not yet verified' },
  'common.loading': { en: 'Loading…', ur: 'لوڈ ہو رہا ہے…' },
  'common.noResults': { en: 'No verified records to show yet', ur: 'ابھی تصدیق شدہ ریکارڈ موجود نہیں' },
  'common.requested': { en: 'Information requested from the local community', ur: 'مقامی برادری سے معلومات طلب' },
  'common.readMore': { en: 'Read article', ur: 'مضمون پڑھیں' },
  'common.back': { en: 'Back', ur: 'واپس' },
  'common.close': { en: 'Close', ur: 'بند کریں' },
  'common.save': { en: 'Save', ur: 'محفوظ کریں' },
  'common.delete': { en: 'Delete', ur: 'حذف کریں' },
  'common.edit': { en: 'Edit', ur: 'ترمیم' },
  'common.add': { en: 'Add new', ur: 'نیا شامل کریں' },
  'hero.kicker': { en: 'Makran · Balochistan · Pakistan', ur: 'مکران · بلوچستان · پاکستان' },
  'hero.title': { en: 'Discover Tump', ur: 'تمپ کو دریافت کریں' },
  'hero.subtitle': { en: 'Explore the People, Culture, History and Beauty of Our Homeland.', ur: 'ہمارے وطن کے لوگوں، ثقافت، تاریخ اور خوبصورتی کو دریافت کریں۔' },
  'hero.tagline': { en: 'The Heart of Makran – Our Home, Our Heritage, Our Future.', ur: 'مکران کا دل – ہمارا گھر، ہماری میراث، ہمارا مستقبل۔' },
  'hero.search': { en: 'Search villages, heritage, services…', ur: 'گاؤں، میراث، خدمات تلاش کریں…' },
  'hero.explore': { en: 'Explore Tump', ur: 'تمپ دیکھیں' },
  'hero.villages': { en: 'Discover Villages', ur: 'گاؤں دریافت کریں' },
  'home.intro': { en: 'A living homeland, documented with care', ur: 'ایک زندہ وطن، احتیاط کے ساتھ دستاویز' },
  'home.categories': { en: 'Discover every side of the region', ur: 'علاقے کے ہر پہلو کو دریافت کریں' },
  'home.stats': { en: 'Facts, with their dates and sources', ur: 'حقائق، ان کی تاریخ اور ماخذ کے ساتھ' },
  'home.updates': { en: 'Latest verified updates', ur: 'تازہ تصدیق شدہ معلومات' },
  'home.community': { en: 'Help us document Tump, together', ur: 'تمپ کو دستاویز کرنے میں ہماری مدد کریں' },
  'villages.title': { en: 'Explore the Villages of Tump', ur: 'تمپ کے گاؤں دریافت کریں' },
  'villages.subtitle': { en: 'Town, villages and rural communities — each profile states what is known and what still needs verification.', ur: 'شہر، گاؤں اور دیہی برادریاں — ہر پروفائل میں معلوم اور تصدیق طلب معلومات الگ ہیں۔' },
  'filter.all': { en: 'All', ur: 'سب' },
  'filter.withCoordinates': { en: 'With map coordinates', ur: 'نقشہ کے ساتھ' },
  'filter.withPopulation': { en: 'With census data', ur: 'مردم شماری کے ساتھ' },
  'filter.requested': { en: 'Details requested', ur: 'معلومات طلب' },
  'map.title': { en: 'Interactive map of verified locations', ur: 'تصدیق شدہ مقامات کا انٹرایکٹو نقشہ' },
  'map.note': { en: 'Only point locations backed by a cited record are plotted. No administrative boundary is drawn.', ur: 'صرف ماخذ کے ساتھ تصدیق شدہ نقطے دکھائے گئے ہیں۔ کوئی انتظامی سرحد نہیں بنائی گئی۔' },
  'contribute.title': { en: 'Contribute to Discover Tump', ur: 'ڈسکور تمپ میں حصہ ڈالیں' },
  'contribute.note': { en: 'Submissions enter a moderation queue. Nothing is published automatically.', ur: 'جمع کرائی گئی معلومات جائزہ قطار میں جاتی ہیں۔ کچھ بھی خودکار طور پر شائع نہیں ہوتا۔' },
  'admin.title': { en: 'Administration', ur: 'انتظامیہ' },
  'admin.subtitle': { en: 'Review submissions and manage verified records', ur: 'جمع کرائی گئی معلومات کا جائزہ اور ریکارڈ کا انتظام' },
  'admin.demo': { en: 'Local demo mode — no production credentials are stored in this frontend.', ur: 'مقامی ڈیمو موڈ — اس فرنٹ اینڈ میں کوئی حقیقی سند محفوظ نہیں ہے۔' },
  'footer.tagline': { en: 'Our home. Our heritage. Our future.', ur: 'ہمارا گھر۔ ہماری میراث۔ ہمارا مستقبل۔' },
  'footer.research': { en: 'Research date: 27 November 2026', ur: 'تحقیق کی تاریخ: 27 نومبر 2026' },
};

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  l: (value?: Localized | string) => string;
  dir: 'ltr' | 'rtl';
};

const I18nContext = createContext<I18nValue | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('discover-tump-lang');
    return saved === 'ur' || saved === 'bal' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try { localStorage.setItem('discover-tump-lang', lang); } catch { /* storage unavailable */ }
  }, [lang]);

  const value = useMemo<I18nValue>(() => ({
    lang,
    setLang: setLangState,
    t: (key) => dictionary[key]?.[lang] ?? dictionary[key]?.en ?? key,
    l: (value) => {
      if (!value) return '';
      if (typeof value === 'string') return value;
      return value[lang] ?? value.en;
    },
    dir: lang === 'en' ? 'ltr' : 'rtl',
  }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
