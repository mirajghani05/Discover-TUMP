import type { Article, CultureEntry, Listing, MapPoint, Photo, Stat, TimelineEvent, Village } from '@/types';

const notVerified = 'Information not yet verified';

const requested = (subject: string) => `${subject}: ${notVerified}. Residents and local institutions are invited to submit evidence through the contribution form.`;

function reportedVillage(id: string, name: string, note: string): Village {
  return {
    id,
    slug: id,
    name,
    kind: 'village',
    status: 'unverified',
    short: { en: `Reported locality in the Tump region. ${notVerified}.` },
    sections: [
      {
        id: 'overview',
        title: { en: 'Overview' },
        body: {
          en: `${note} This profile is intentionally opened with no inferred population, coordinates, facilities or history.`,
        },
        verification: 'unverified',
        sourceIds: ['local-roads-report'],
        requested: true,
      },
      {
        id: 'location',
        title: { en: 'Geographical location' },
        body: { en: requested('Exact location and distance from Tump town') },
        verification: 'unverified',
        requested: true,
      },
      {
        id: 'community',
        title: { en: 'Community life and facilities' },
        body: { en: requested('Schools, healthcare, roads, landmarks and local businesses') },
        verification: 'unverified',
        requested: true,
      },
    ],
    gallery: [],
    sourceIds: ['local-roads-report'],
    updated: '2026-11-27',
  };
}

export const seedVillages: Village[] = [
  {
    id: 'v-tump',
    slug: 'tump',
    name: 'Tump',
    localName: 'تمپ',
    kind: 'town',
    status: 'official',
    short: {
      en: 'The district headquarters and principal town of the Tump region in Makran, Balochistan.',
      ur: 'مکران، بلوچستان میں تمپ علاقے کا ضلعی صدر مقام اور مرکزی شہر۔',
    },
    coordinates: [26.096935, 62.365363],
    distanceFromTump: 'Reference point for the region',
    population: { value: '49,269', year: '2023', level: 'Tump city (urban locality)' },
    sections: [
      {
        id: 'introduction',
        title: { en: 'Introduction', ur: 'تعارف' },
        body: {
          en: 'Tump is the principal town and headquarters of Tump District in the Makran division of Balochistan. It was part of Kech District until the 2026 district notification. The town is the reference point used throughout this portal when describing the surrounding villages and rural communities.',
          ur: 'تمپ، بلوچستان کے مکران ڈویژن میں تمپ ضلع کا مرکزی شہر اور صدر مقام ہے۔ 2026 میں ضلع بنانے سے قبل یہ کیچ ضلع کا حصہ تھا۔',
        },
        verification: 'news',
        sourceIds: ['wikipedia-tump-city', 'balochistan24-notification', 'osm-tump'],
      },
      {
        id: 'geography',
        title: { en: 'Geography' },
        body: {
          en: 'Tump lies in the southern Makran region of Balochistan, close to the Pakistan–Iran border. The DOAM record for Tump Qalat places the archaeological cemetery on the right bank of Nihing Kaur, inside the village of Tump. Precise administrative boundaries are not drawn on this site; only point locations from cited records are shown.',
        },
        verification: 'official',
        sourceIds: ['doam-tump-qalat', 'osm-tump', 'wikipedia-tump-city'],
      },
      {
        id: 'history',
        title: { en: 'History and background' },
        body: {
          en: 'The documented archaeological record at Tump Qalat describes a large cemetery of cairns associated with the Zangian period (2nd century BCE–2nd century CE). The site is published in the Department of Archaeology and Museums catalogue with a bibliography dating to 1990. Modern administrative history is documented in 2026 reporting on the creation of Tump District.',
        },
        verification: 'official',
        sourceIds: ['doam-tump-qalat', 'dailytimes-district'],
      },
      {
        id: 'population',
        title: { en: 'Population' },
        body: {
          en: '2023 census: Tump city 49,269; Tump Tehsil 147,041. These are 2023 census figures on the boundaries used for that census, not an estimate of the present-day district or of any individual village.',
        },
        verification: 'census',
        sourceIds: ['pbs-2023', 'wikipedia-tump-city', 'citypop-tump-tehsil'],
      },
      {
        id: 'culture',
        title: { en: 'Culture and community life' },
        body: {
          en: 'Balochi is the mother tongue of the great majority of residents recorded in the 2023 census for Tump Tehsil. Broader Balochi cultural practices — language, poetry, music, embroidery, hospitality and seasonal celebrations — are documented in the Culture section. Local expressions and Tump-specific customs should be added by residents rather than inferred.',
        },
        verification: 'census',
        sourceIds: ['citypop-tump-tehsil', 'wikipedia-balochi'],
      },
      {
        id: 'economy',
        title: { en: 'Occupations, agriculture and livestock' },
        body: {
          en: 'Makran’s rural economy includes date palms, small-scale farming and livestock, but no verified crop or production figures for Tump are available in the sources reviewed. Community-submitted detail is required before figures can be displayed.',
        },
        verification: 'unverified',
        sourceIds: [],
        requested: true,
      },
      {
        id: 'facilities',
        title: { en: 'Education and healthcare' },
        body: {
          en: requested('A verified list of schools, colleges, hospitals and health units in Tump town'),
        },
        verification: 'unverified',
        sourceIds: ['balochistan-education', 'balochistan-health'],
        requested: true,
      },
      {
        id: 'transport',
        title: { en: 'Roads and transportation' },
        body: {
          en: 'Local reporting refers to road links between Tump, Mand and nearby settlements, but route details and conditions change and have not been verified for this site. Road information is requested from the local community and relevant departments.',
        },
        verification: 'unverified',
        sourceIds: ['local-roads-report'],
        requested: true,
      },
      {
        id: 'landmarks',
        title: { en: 'Landmarks' },
        body: {
          en: 'Tump Qalat is the landmark with a published archaeological record. Other landmarks require verification and photographs from residents.',
        },
        verification: 'official',
        sourceIds: ['doam-tump-qalat'],
      },
    ],
    gallery: ['landscape-01', 'landscape-02', 'landscape-03', 'portrait-01'],
    sourceIds: ['osm-tump', 'wikipedia-tump-city', 'doam-tump-qalat', 'citypop-tump-tehsil', 'balochistan24-notification'],
    updated: '2026-11-27',
  },
  {
    id: 'v-balicha',
    slug: 'balicha',
    name: 'Balicha',
    localName: 'بالچا',
    kind: 'village',
    status: 'community',
    short: {
      en: 'An important village and community associated with the Tump region. Its precise location, facilities and history are being documented with residents.',
      ur: 'تمپ علاقے سے منسلک اہم گاؤں اور برادری۔ ان کا درست محل وقوع، سہولیات اور تاریخ مقامی لوگوں کے ساتھ دستاویز کی جا رہی ہے۔',
    },
    sections: [
      {
        id: 'introduction',
        title: { en: 'Introduction', ur: 'تعارف' },
        body: {
          en: 'Balicha (بالچا) is included as an initial community profile because residents and local references associate it with Tump. No population, coordinates, school, hospital, landmark or business record for Balicha has been independently verified for this site, so none is published here.',
        },
        verification: 'community',
        sourceIds: ['community-photos'],
      },
      {
        id: 'location',
        title: { en: 'Geographical location and distance from Tump' },
        body: { en: requested('Balicha’s verified coordinates, administrative location and distance from Tump town') },
        verification: 'unverified',
        requested: true,
      },
      {
        id: 'history',
        title: { en: 'History and background' },
        body: { en: requested('Balicha’s history, settlements and oral traditions') },
        verification: 'unverified',
        requested: true,
      },
      {
        id: 'culture',
        title: { en: 'Local culture and traditions' },
        body: { en: requested('Balocha/Balichi expressions, customs and community traditions specific to Balicha') },
        verification: 'unverified',
        requested: true,
      },
      {
        id: 'livelihoods',
        title: { en: 'Occupations, agriculture and livestock' },
        body: { en: requested('Main occupations, crops, date palms and livestock in Balicha') },
        verification: 'unverified',
        requested: true,
      },
      {
        id: 'education',
        title: { en: 'Schools and educational facilities' },
        body: { en: requested('School names, levels and verified locations in Balicha') },
        verification: 'unverified',
        sourceIds: ['balochistan-education'],
        requested: true,
      },
      {
        id: 'health',
        title: { en: 'Healthcare facilities' },
        body: { en: requested('Clinics, health units, pharmacies and emergency contacts in Balicha') },
        verification: 'unverified',
        sourceIds: ['balochistan-health'],
        requested: true,
      },
      {
        id: 'roads',
        title: { en: 'Roads and transportation' },
        body: { en: requested('Road connections, transport services and travel time from Tump') },
        verification: 'unverified',
        requested: true,
      },
      {
        id: 'landmarks',
        title: { en: 'Important landmarks' },
        body: { en: requested('Named landmarks and their locations in Balicha') },
        verification: 'unverified',
        requested: true,
      },
      {
        id: 'businesses',
        title: { en: 'Local businesses' },
        body: { en: requested('Verified shops, services and agricultural businesses in Balicha') },
        verification: 'unverified',
        requested: true,
      },
    ],
    gallery: ['landscape-02', 'landscape-03'],
    sourceIds: ['community-photos'],
    updated: '2026-11-27',
  },
  {
    id: 'v-mand',
    slug: 'mand',
    name: 'Mand',
    kind: 'tehsil',
    status: 'community',
    short: { en: 'A town and tehsil associated with the Tump region, mapped by OpenStreetMap and listed in administrative reporting.' },
    coordinates: [26.1159615, 62.0281098],
    sections: [
      {
        id: 'overview',
        title: { en: 'Overview' },
        body: {
          en: 'OpenStreetMap records Mand as a town in Mand Tehsil; secondary reporting lists Mand among the tehsils of the new Tump District. Detailed local information has not yet been verified for this portal.',
        },
        verification: 'community',
        sourceIds: ['osm-mand', 'wikipedia-tump-district'],
      },
      {
        id: 'details',
        title: { en: 'Facilities, history and community information' },
        body: { en: requested('Mand’s population, distances, institutions, landmarks and local history') },
        verification: 'unverified',
        requested: true,
      },
    ],
    gallery: [],
    sourceIds: ['osm-mand', 'wikipedia-tump-district'],
    updated: '2026-11-27',
  },
  {
    id: 'v-zamoran',
    slug: 'zamoran',
    name: 'Zamoran',
    kind: 'tehsil',
    status: 'unverified',
    short: { en: 'A tehsil listed in secondary reporting about Tump District. Local details await verification.' },
    sections: [
      {
        id: 'overview',
        title: { en: 'Overview' },
        body: {
          en: 'Zamoran appears in secondary administrative reporting on Tump District. No coordinates, population, facility list or history has been independently verified for this profile.',
        },
        verification: 'unverified',
        sourceIds: ['wikipedia-tump-district'],
        requested: true,
      },
      {
        id: 'details',
        title: { en: 'Information requested from the local community' },
        body: { en: requested('Zamoran’s town/village names, facilities, landmarks and geography') },
        verification: 'unverified',
        requested: true,
      },
    ],
    gallery: [],
    sourceIds: ['wikipedia-tump-district'],
    updated: '2026-11-27',
  },
  reportedVillage('v-kolahoo', 'Kolahoo', 'Named in local reporting on roads around Tump and Mand.'),
  reportedVillage('v-meerabad', 'Meerabad', 'Named in local reporting on roads around Tump and Mand.'),
  reportedVillage('v-nasirabad', 'Nasirabad', 'Named in local reporting on roads around Tump and Mand.'),
  reportedVillage('v-nizarabad', 'Nizarabad', 'Named in local reporting on roads around Tump and Mand.'),
];

export const seedStats: Stat[] = [
  {
    id: 'city-pop',
    label: { en: 'Tump city population', ur: 'تمپ شہر کی آبادی' },
    value: '49,269',
    detail: { en: '2023 census · urban locality', ur: '2023 کی مردم شماری · شہری آبادی' },
    sourceIds: ['pbs-2023', 'wikipedia-tump-city'],
    year: '2023',
  },
  {
    id: 'tehsil-pop',
    label: { en: 'Tump Tehsil population', ur: 'تمپ تحصیل کی آبادی' },
    value: '147,041',
    detail: { en: '2023 census · tehsil boundaries used in 2023', ur: '2023 کی مردم شماری · 2023 کی انتظامی حدود' },
    sourceIds: ['pbs-2023', 'citypop-tump-tehsil'],
    year: '2023',
  },
  {
    id: 'mother-tongue',
    label: { en: 'Balochi mother tongue', ur: 'بلوچی مادری زبان' },
    value: '146,567',
    detail: { en: '2023 census · Tump Tehsil', ur: '2023 کی مردم شماری · تمپ تحصیل' },
    sourceIds: ['citypop-tump-tehsil'],
    year: '2023',
  },
  {
    id: 'district-status',
    label: { en: 'District status', ur: 'ضلعے کا درجہ' },
    value: '2026',
    detail: { en: 'Notification reported 9 March 2026', ur: '9 مارچ 2026 کو نوٹیفکیشن کی خبر' },
    sourceIds: ['balochistan24-notification', 'dailytimes-district'],
    year: '2026',
  },
];

export const seedTimeline: TimelineEvent[] = [
  {
    id: 't-qalat-period',
    date: '2nd c. BCE – 2nd c. CE',
    title: { en: 'Tump Qalat cemetery period' },
    body: {
      en: 'The Department of Archaeology and Museums dates the Tump Qalat cairn cemetery to the Zangian period, on the right bank of Nihing Kaur inside Tump village.',
    },
    verification: 'official',
    sourceIds: ['doam-tump-qalat'],
  },
  {
    id: 't-survey-1990',
    date: '1990',
    title: { en: 'Archaeological survey published' },
    body: {
      en: 'DOAM cites Besenval and Sanlaville, “Cartography of Ancient Settlements in Central Southern Pakistani Makran: New Data”, Mesopotamia Vol. 25 (1990).',
    },
    verification: 'academic',
    sourceIds: ['doam-tump-qalat'],
  },
  {
    id: 't-census-2023',
    date: '2023',
    title: { en: 'Seventh Population and Housing Census' },
    body: {
      en: 'Pakistan’s first digital census records 49,269 residents for Tump city and 147,041 for Tump Tehsil on the boundaries used in 2023.',
    },
    verification: 'census',
    sourceIds: ['pbs-2023', 'citypop-tump-tehsil'],
  },
  {
    id: 't-district-2026',
    date: 'February–March 2026',
    title: { en: 'Tump becomes a district' },
    body: {
      en: 'Reporting in March 2026 describes the notification creating Tump District by the Chief Minister of Balochistan; secondary sources date the upgrade to 24 February 2026. The official gazette should be consulted for the exact effective date.',
    },
    verification: 'news',
    sourceIds: ['balochistan24-notification', 'dailytimes-district', 'wikipedia-tump-district'],
  },
  {
    id: 't-khuli-2026',
    date: '12 May 2026',
    title: { en: 'First Khuli Kachehri in Tump District' },
    body: {
      en: 'Radio Pakistan reports an open forum chaired by the Commandant of FC Balochistan (South), attended by the newly appointed Deputy Commissioner, DPO and district officers, with briefings on development initiatives.',
    },
    verification: 'news',
    sourceIds: ['radio-khuli-kachehri'],
  },
];

export const seedCulture: CultureEntry[] = [
  {
    id: 'language',
    title: { en: 'Balochi language', ur: 'بلوچی زبان' },
    body: {
      en: 'Balochi is the mother tongue of 146,567 people in Tump Tehsil according to the 2023 census. Makrani varieties form part of the wider Balochi language continuum. Local expressions should be recorded by residents in their exact spelling rather than machine-translated.',
    },
    sourceIds: ['citypop-tump-tehsil', 'wikipedia-balochi'],
    verification: 'census',
  },
  {
    id: 'dress',
    title: { en: 'Clothing and embroidery' },
    body: {
      en: 'Across Baloch communities, embroidered textiles and distinctive dress are important forms of identity and craft. Tump-specific styles, motifs and makers have not been verified here; photographs and attributed descriptions are invited from local contributors.',
    },
    image: 'culture-04',
    sourceIds: ['wikipedia-balochi-embroidery', 'community-photos'],
    verification: 'community',
  },
  {
    id: 'music',
    title: { en: 'Music and poetry' },
    body: {
      en: 'Balochi musical and poetic traditions are part of the wider regional heritage. This section is a place for verified local performances, poets and oral histories — none are attributed here without a source and permission.',
    },
    sourceIds: ['wikipedia-balochi'],
    verification: 'unverified',
  },
  {
    id: 'storytelling',
    title: { en: 'Storytelling and oral history' },
    body: {
      en: 'Family narratives about migration, land,-water and community life are valuable historical evidence. Submissions are reviewed before publication so that names, dates and places can be checked.',
    },
    sourceIds: ['community-photos'],
    verification: 'community',
  },
  {
    id: 'food',
    title: { en: 'Food and hospitality' },
    body: {
      en: 'Hospitality is widely emphasised in Balochi cultural descriptions. Verified local dishes, cooking methods and food-related customs for Tump and Balicha are requested from residents.',
    },
    image: 'culture-05',
    sourceIds: ['wikipedia-balochi', 'community-photos'],
    verification: 'community',
  },
  {
    id: 'celebrations',
    title: { en: 'Weddings, Eid and celebrations' },
    body: {
      en: 'Wedding and Eid practices vary across families and localities. Rather than present general customs as unique to Tump, this section invites named, attributed accounts from the community.',
    },
    image: 'culture-06',
    sourceIds: ['community-photos'],
    verification: 'community',
  },
  {
    id: 'crafts',
    title: { en: 'Traditional crafts' },
    body: {
      en: 'Textiles, embroidery and everyday crafts are documented here as regional context. Any claim of a Tump-specific craft or origin requires evidence and community attribution.',
    },
    image: 'culture-07',
    sourceIds: ['wikipedia-balochi-embroidery', 'community-photos'],
    verification: 'community',
  },
];

export const seedArticles: Article[] = [
  {
    id: 'a-notification',
    slug: 'tump-district-notification',
    title: { en: 'Notification issued for creation of Tump district', ur: 'تمپ ضلعے کے قیام کا نوٹیفکیشن جاری' },
    date: '2026-03-09',
    author: 'Balochistan 24 web desk',
    sourceIds: ['balochistan24-notification'],
    category: 'District administration',
    image: 'landscape-01',
    summary: {
      en: 'Reporting from Turbat says the Chief Minister of Balochistan issued the official notification for a new Tump district and handed it to a provincial parliamentary secretary.',
    },
    body: [
      {
        en: 'On 9 March 2026, Balochistan 24 reported that Chief Minister Mir Sarfraz Bugti issued the official notification for the creation of Tump district during a visit to Turbat.',
      },
      {
        en: 'The report states that the notification was handed over to Parliamentary Secretary Mir Asghar Rind in the presence of provincial ministers and senior officials, and that the government described new districts as a means to strengthen local governance and service delivery.',
      },
      { en: 'This item summarises the cited news report. It is not an official gazette copy; consult the provincial government record for legal detail.' },
    ],
    verification: 'news',
  },
  {
    id: 'a-khuli',
    slug: 'first-khuli-kachehri-tump',
    title: { en: 'Tump enters a new era of development after becoming district', ur: 'ضلع بننے کے بعد تمپ ترقی کے نئے دور میں' },
    date: '2026-05-12',
    author: 'Radio Pakistan',
    sourceIds: ['radio-khuli-kachehri'],
    category: 'Development',
    image: 'landscape-02',
    summary: {
      en: 'Radio Pakistan reports the first Khuli Kachehri in Tump District and a briefing on development initiatives and farmer support.',
    },
    body: [
      {
        en: 'Radio Pakistan reported on 12 May 2026 that the first Khuli Kachehri (open forum) in Tump District was held under the chairmanship of the Commandant of FC Balochistan (South).',
      },
      {
        en: 'According to the report, the newly appointed Deputy Commissioner, District Police Officer, district administration officers and public representatives attended. A briefing was given on projects under the Balochistan Special Development Initiative, and cheques were distributed under the Green Pakistan Initiative.',
      },
      { en: 'Names of individual office-holders and project amounts are not reproduced here because they were not independently verified for this portal.' },
    ],
    verification: 'news',
  },
  {
    id: 'a-qalat',
    slug: 'tump-qalat-archaeological-record',
    title: { en: 'Tump Qalat: the published archaeological record', ur: 'تمپ قلات: شائع شدہ آثاریاتی ریکارڈ' },
    date: '2026-11-27',
    author: 'Discover Tump research desk',
    sourceIds: ['doam-tump-qalat'],
    category: 'Heritage reference',
    image: 'kalat-03',
    summary: {
      en: 'A reference note on what the Department of Archaeology and Museums officially records for Tump Qalat — and what it does not say.',
    },
    body: [
      {
        en: 'The Department of Archaeology and Museums (DOAM) catalogues Tump Qalat as an archaeological cemetery in Balochistan, historically associated with the Zangian period (2nd century BCE–2nd century CE).',
      },
      {
        en: 'The record describes a large cemetery of cairns of round, oval, square and rectangular shapes inside Tump village on the right bank of Nihing Kaur. It gives coordinates 26.125000, 62.379166667, lists private ownership and states that the site is not legally protected.',
      },
      {
        en: 'DOAM notes that the mound is nearly destroyed and cites Besenval and Sanlaville (1990). The record does not establish public access, visiting hours, visitor facilities or a ticketed tourism site; this portal therefore describes it as a documented heritage place rather than a confirmed attraction.',
      },
    ],
    verification: 'official',
  },
];

export const seedPhotos: Photo[] = [
  { id: 'p01', src: '/photos/landscape-01.jpg', title: 'Landscape from the supplied local collection', category: 'landscape', caption: 'Supplied community photograph. Exact location to be confirmed before attribution.', credit: 'Project contributor', verification: 'community' },
  { id: 'p02', src: '/photos/landscape-02.jpg', title: 'Regional landscape', category: 'landscape', caption: 'Illustrative regional imagery from the supplied collection; exact location unverified.', credit: 'Project contributor', verification: 'community' },
  { id: 'p03', src: '/photos/landscape-03.jpg', title: 'Landscape detail', category: 'landscape', caption: 'Illustrative regional imagery from the supplied collection; exact location unverified.', credit: 'Project contributor', verification: 'community' },
  { id: 'p04', src: '/photos/portrait-01.jpg', title: 'Portrait from the local collection', category: 'community', caption: 'Supplied community photograph. Subject and permission record to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p05', src: '/photos/kalat-01.jpg', title: 'Tump Kalat collection image 01', category: 'heritage', caption: 'Supplied in the project’s “tump kalat” folder. Exact subject and photographer to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p06', src: '/photos/kalat-02.jpg', title: 'Tump Kalat collection image 02', category: 'heritage', caption: 'Supplied in the project’s “tump kalat” folder. Exact subject and photographer to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p07', src: '/photos/kalat-03.jpg', title: 'Tump Kalat collection image 03', category: 'heritage', caption: 'Supplied in the project’s “tump kalat” folder. Exact subject and photographer to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p08', src: '/photos/kalat-04.jpg', title: 'Tump Kalat collection image 04', category: 'heritage', caption: 'Supplied in the project’s “tump kalat” folder. Exact subject and photographer to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p09', src: '/photos/culture-01.jpg', title: 'Cultural collection image 01', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p10', src: '/photos/culture-02.jpg', title: 'Cultural collection image 02', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p11', src: '/photos/culture-03.jpg', title: 'Cultural collection image 03', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p12', src: '/photos/culture-04.jpg', title: 'Cultural collection image 04', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p13', src: '/photos/culture-05.jpg', title: 'Cultural collection image 05', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p14', src: '/photos/culture-06.jpg', title: 'Cultural collection image 06', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p15', src: '/photos/culture-07.jpg', title: 'Cultural collection image 07', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
  { id: 'p16', src: '/photos/culture-08.jpg', title: 'Cultural collection image 08', category: 'culture', caption: 'Supplied in the project’s “Tump Culture” folder. Subject and permission to be confirmed.', credit: 'Project contributor', verification: 'community' },
];

export const seedMapPoints: MapPoint[] = [
  { id: 'm-tump', name: 'Tump town', category: 'town', coordinates: [26.096935, 62.365363], detail: 'District headquarters. 2023 census city population: 49,269.', sourceId: 'wikipedia-tump-city', link: '/villages/tump' },
  { id: 'm-qalat', name: 'Tump Qalat', category: 'heritage', coordinates: [26.125, 62.379166667], detail: 'DOAM archaeological cemetery record 8683. Private ownership; not legally protected; public access not established.', sourceId: 'doam-tump-qalat', link: '/history' },
  { id: 'm-mand', name: 'Mand', category: 'town', coordinates: [26.1159615, 62.0281098], detail: 'Town mapped by OpenStreetMap; listed as a tehsil in secondary reporting.', sourceId: 'osm-mand', link: '/villages/mand' },
];

export const seedListings: Listing[] = [];

export const categories = [
  { id: 'history', label: 'History & Heritage', to: '/history', icon: 'Landmark' },
  { id: 'culture', label: 'Culture & Traditions', to: '/culture', icon: 'Palette' },
  { id: 'villages', label: 'Villages & Communities', to: '/villages', icon: 'MapPin' },
  { id: 'nature', label: 'Nature & Geography', to: '/geography', icon: 'Mountain' },
  { id: 'agriculture', label: 'Agriculture', to: '/agriculture', icon: 'Wheat' },
  { id: 'education', label: 'Education', to: '/education', icon: 'GraduationCap' },
  { id: 'healthcare', label: 'Healthcare', to: '/healthcare', icon: 'HeartPulse' },
  { id: 'tourism', label: 'Tourism', to: '/tourism', icon: 'Compass' },
  { id: 'business', label: 'Local Businesses', to: '/businesses', icon: 'Store' },
  { id: 'news', label: 'News & Development', to: '/news', icon: 'Newspaper' },
] as const;
