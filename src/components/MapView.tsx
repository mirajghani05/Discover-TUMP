import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import { Crosshair, ExternalLink, Search } from 'lucide-react';
import { useDb } from '@/data/store';
import { sourceMap } from '@/data/sources';
import { useI18n } from '@/lib/i18n';
import type { MapPoint } from '@/types';

const categories: MapPoint['category'][] = ['town', 'village', 'heritage', 'nature', 'education', 'health', 'administration'];
const glyphs: Record<MapPoint['category'], string> = {
  town: '◆', village: '●', heritage: '▲', nature: '❋', education: '✦', health: '✚', administration: '★',
};

function markerIcon(category: MapPoint['category']) {
  return L.divIcon({
    className: '',
    html: `<div class="map-marker map-marker--${category}">${glyphs[category]}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -16],
  });
}

function Controller({ selected }: { selected?: MapPoint }) {
  const map = useMap();
  useEffect(() => {
    if (selected) map.flyTo(selected.coordinates, Math.max(map.getZoom(), 11), { duration: 1 });
  }, [selected, map]);
  return null;
}

export function MapView({ height = 'h-[480px]' }: { height?: string }) {
  const { mapPoints } = useDb();
  const { t } = useI18n();
  const [active, setActive] = useState<MapPoint['category'][]>(categories);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<MapPoint>();

  const icons = useMemo(() => Object.fromEntries(categories.map((c) => [c, markerIcon(c)])) as Record<MapPoint['category'], L.DivIcon>, []);
  const visible = mapPoints.filter((point) => active.includes(point.category) && point.name.toLowerCase().includes(query.toLowerCase()));

  const toggle = (category: MapPoint['category']) => setActive((current) => current.includes(category) ? current.filter((c) => c !== category) : [...current, category]);

  return (
    <div className="surface overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-900/10 p-4 dark:border-white/10">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button key={category} type="button" onClick={() => toggle(category)}
              className={`chip capitalize transition ${active.includes(category) ? 'border-gold-500/50 bg-gold-500/15 text-gold-700 dark:text-gold-300' : 'opacity-60'}`}>
              <span aria-hidden="true">{glyphs[category]}</span> {category}
            </button>
          ))}
        </div>
        <label className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-800/50 dark:text-sand-200/50" />
          <input aria-label={t('hero.search')} className="input py-2 pl-9 text-xs" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('hero.search')} />
        </label>
      </div>

      <div className={`relative ${height} bg-sand-200 dark:bg-forest-900`}>
        <MapContainer center={[26.105, 62.18]} zoom={10} scrollWheelZoom={false} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Controller selected={selected} />
          {visible.map((point) => (
            <Marker key={point.id} position={point.coordinates} icon={icons[point.category]} eventHandlers={{ click: () => setSelected(point) }}>
              <Popup>
                <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-gold-700">{point.category}</p>
                <strong className="block text-sm text-forest-900">{point.name}</strong>
                <span className="mt-1 block text-xs text-forest-800/75">{point.detail}</span>
                <span className="mt-2 block text-[11px] text-forest-800/55">
                  Source: <a href={sourceMap[point.sourceId]?.url} target="_blank" rel="noreferrer" className="underline">{sourceMap[point.sourceId]?.organisation ?? 'cited record'}</a>
                </span>
                {point.link && <Link to={point.link} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-gold-700">Open profile <ExternalLink size={11} /></Link>}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="grid gap-4 border-t border-forest-900/10 p-4 dark:border-white/10 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-wrap gap-2">
          {visible.map((point) => (
            <button key={point.id} type="button" onClick={() => setSelected(point)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${selected?.id === point.id ? 'border-gold-500 bg-gold-500/15 text-gold-700 dark:text-gold-300' : 'border-forest-900/10 hover:border-gold-400 dark:border-white/15 dark:text-sand-100'}`}>
              <Crosshair size={12} /> {point.name}
            </button>
          ))}
          {!visible.length && <p className="text-xs text-forest-800/60 dark:text-sand-200/60">{t('common.noResults')}</p>}
        </div>
        <p className="max-w-sm text-[11px] leading-5 text-forest-800/55 dark:text-sand-200/55">{t('map.note')}</p>
      </div>
    </div>
  );
}
