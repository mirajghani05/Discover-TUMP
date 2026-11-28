import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { loadRemoteDb } from '@/lib/api';
import { I18nProvider } from '@/lib/i18n';
import { AuthProvider } from '@/lib/auth';
import { Layout } from '@/components/Layout';
import { Loading } from '@/components/UI';
import { Home } from '@/pages/Home';
import { Villages } from '@/pages/Villages';
import { VillageProfile } from '@/pages/VillageProfile';
import { History } from '@/pages/History';
import { Culture } from '@/pages/Culture';
import { Geography } from '@/pages/Geography';
import { Agriculture } from '@/pages/Agriculture';
import { District } from '@/pages/District';
import { News, ArticlePage } from '@/pages/News';
import { NotFound } from '@/pages/NotFound';
import { Education, Healthcare, Businesses } from '@/pages/Directories';
import { Contribute } from '@/pages/Contribute';

const Tourism = lazy(() => import('@/pages/Tourism').then((m) => ({ default: m.Tourism })));
const MapPage = lazy(() => import('@/pages/MapPage').then((m) => ({ default: m.MapPage })));
const GalleryPage = lazy(() => import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const SearchPage = lazy(() => import('@/pages/SearchPage').then((m) => ({ default: m.SearchPage })));
const Admin = lazy(() => import('@/pages/Admin').then((m) => ({ default: m.Admin })));

function AppRoutes() {
  return (
    <Layout>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-lg focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
      <Suspense fallback={<div className="container-page py-20"><Loading /></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/villages" element={<Villages />} />
          <Route path="/villages/:slug" element={<VillageProfile />} />
          <Route path="/history" element={<History />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/geography" element={<Geography />} />
          <Route path="/agriculture" element={<Agriculture />} />
          <Route path="/education" element={<Education />} />
          <Route path="/healthcare" element={<Healthcare />} />
          <Route path="/tourism" element={<Tourism />} />
          <Route path="/district" element={<District />} />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<ArticlePage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contribute" element={<Contribute />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  useEffect(() => {
    void loadRemoteDb();
  }, []);

  return (
    <I18nProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </I18nProvider>
  );
}
