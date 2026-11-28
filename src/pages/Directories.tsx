import { Directory } from '@/components/Directory';
import { useSeo } from '@/lib/seo';

export function Education() {
  useSeo({ title: 'Schools & Colleges in Tump — Education Directory', description: 'Searchable education directory for Tump and surrounding villages. Only verified institutions are listed; information not yet verified is clearly marked.' });
  return <Directory directory="education" eyebrow="Education directory" title="Schools, colleges and training" subtitle="Government and private institutions, boys' and girls' schools, colleges and vocational centres — listed only when verified." categories={['Government school', 'Private school', 'Boys school', 'Girls school', 'College', 'Vocational']} emptyDescription="No school records have been independently verified for Tump and its villages yet. Use the Balochistan School Education Department portal for official records and submit confirmed details for review." officialUrl="https://sedd.balochistan.gov.pk/" officialLabel="Balochistan School Education Department" image="/photos/culture-02.jpg" />;
}

export function Healthcare() {
  useSeo({ title: 'Hospitals & Health Facilities in Tump — Healthcare Directory', description: 'Government hospitals, basic health units, rural health centres, clinics and pharmacies in the Tump region — verified records only.' });
  return <Directory directory="health" eyebrow="Healthcare directory" title="Healthcare and emergency information" subtitle="Hospitals, BHUs, RHUs, private clinics and pharmacies with verified addresses, services and hours where available." categories={['Civil hospital', 'Basic Health Unit', 'Rural Health Centre', 'Private clinic', 'Pharmacy', 'Emergency']} emptyDescription="No health facility record has been independently verified for this portal yet. Check the Balochistan Health Department and submit confirmed facility details for review." officialUrl="https://health.balochistan.gov.pk/" officialLabel="Balochistan Health Department" image="/photos/landscape-02.jpg" />;
}

export function Businesses() {
  useSeo({ title: 'Local Businesses in Tump — Shops, Services & Trade', description: 'A searchable directory of grocery stores, restaurants, agricultural businesses, transport, mechanics, internet and construction services in Tump.' });
  return <Directory directory="business" eyebrow="Local business directory" title="Shop local, discover local" subtitle="A community-managed listing of genuine local businesses. No name, address or telephone number is published without verification." categories={['Grocery', 'Restaurant', 'Shops', 'Agricultural', 'Transport', 'Mechanic', 'Internet', 'Construction', 'Other']} emptyDescription="No business listing has been verified yet. Business owners and residents may submit verified names, addresses and services for administrator review." officialUrl="https://balochistan.gov.pk/" officialLabel="Balochistan Government" image="/photos/culture-03.jpg" />;
}
