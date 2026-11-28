import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Landmark, ShieldCheck, Stethoscope, GraduationCap, Route } from 'lucide-react';
import { useDb } from '@/data/store';
import { useI18n } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { PageHero, SectionHeading, Sources, VerificationBadge } from '@/components/UI';

export function District() {
  const { stats } = useDb();
  const { l } = useI18n();

  useSeo({
    title: 'Tump District — administration, history and development',
    description: 'Tump District in Makran, Balochistan: 2026 district status, administrative offices, public services, development projects and verified news.',
    jsonLd: { '@type': 'GovernmentOrganization', name: 'Tump District Administration', areaServed: { '@type': 'AdministrativeArea', name: 'Tump District, Balochistan, Pakistan' } },
  });

  const offices = [
    { icon: Building2, name: 'Deputy Commissioner’s office', status: 'Reported', detail: 'Radio Pakistan reports a newly appointed Deputy Commissioner participating in the first Khuli Kachehri in May 2026. The office holder’s name and contact details are not published pending official verification.', sourceIds: ['radio-khuli-kachehri'] },
    { icon: ShieldCheck, name: 'District Police Office', status: 'Reported', detail: 'The same report refers to a newly appointed District Police Officer and district administration officers. No telephone number or office address is published here.', sourceIds: ['radio-khuli-kachehri'] },
    { icon: Stethoscope, name: 'District health administration', status: 'Unverified', detail: 'Health department contacts and facility lists are requested from official sources before publication.', sourceIds: ['balochistan-health'] },
    { icon: GraduationCap, name: 'Education administration', status: 'Unverified', detail: 'School and college records should be checked against the Balochistan School Education Department.', sourceIds: ['balochistan-education'] },
  ];

  return (
    <>
      <PageHero eyebrow="District administration" title="Tump District" subtitle="A new district in Makran: the reported notification, the offices that have been mentioned in credible reporting, and the records still needed." image="/photos/landscape-01.jpg" />

      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="surface p-8">
            <p className="eyebrow mb-3">Introduction</p>
            <h2 className="section-title">Administrative history</h2>
            <p className="body-copy mt-5">Tump was part of Kech (formerly Turbat) District. In March 2026, reporting from Balochistan described an official notification creating Tump District, with the Chief Minister handing over the notification during a visit to Turbat. Secondary sources date the upgrade to 24 February 2026; the exact effective date should be confirmed from the provincial gazette.</p>
            <p className="body-copy mt-4">Secondary administrative listings name Tump, Mand and Zamoran as tehsils of the new district. This portal labels that listing as secondary and does not publish a district boundary polygon.</p>
            <Sources ids={['dailytimes-district', 'balochistan24-notification', 'wikipedia-tump-district']} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.id} className="surface p-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-800/50 dark:text-sand-200/50">{l(stat.label)}</p>
                <p className="mt-3 font-display text-3xl font-semibold text-gold-600">{stat.value}</p>
                <p className="mt-2 text-xs leading-6 text-forest-800/65 dark:text-sand-200/65">{l(stat.detail)}</p>
                <Sources ids={stat.sourceIds} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-forest-900/10 bg-sand-100/70 py-16 dark:border-white/10 dark:bg-forest-950/50">
        <div className="container-page">
          <SectionHeading eyebrow="Government" title="Offices and public services" description="Names, addresses and contacts are shown only where the cited reporting supports them." />
          <div className="grid gap-5 sm:grid-cols-2">
            {offices.map((office) => (
              <article key={office.name} className="surface p-6">
                <div className="mb-3 flex items-center justify-between gap-3"><h3 className="flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><office.icon size={18} className="text-gold-600" />{office.name}</h3><VerificationBadge value={office.status === 'Reported' ? 'news' : 'unverified'} /></div>
                <p className="body-copy text-sm">{office.detail}</p>
                <Sources ids={office.sourceIds} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <SectionHeading eyebrow="Development" title="Projects, infrastructure and announcements" description="Summaries of reports that specifically mention Tump District." />
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <article className="surface p-8">
            <span className="chip">12 May 2026 · Radio Pakistan</span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-forest-900 dark:text-sand-100">First Khuli Kachehri and development briefing</h3>
            <p className="body-copy mt-4">Radio Pakistan reports that the open forum was chaired by the Commandant of FC Balochistan (South) and attended by the newly appointed Deputy Commissioner, DPO, officers and public representatives. Officials briefed participants on projects under the Balochistan Special Development Initiative; cheques were distributed under the Green Pakistan Initiative.</p>
            <p className="mt-4 text-xs leading-6 text-forest-800/60 dark:text-sand-200/60">Project names, amounts and beneficiary lists are not reproduced because they were not independently verified.</p>
            <Sources ids={['radio-khuli-kachehri']} />
            <Link to="/news/first-khuli-kachehri-tump" className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-gold-600">Read the news item <ArrowRight size={13} /></Link>
          </article>
          <div className="space-y-5">
            {[
              { icon: Route, title: 'Roads and infrastructure', body: 'Current road project lists and completion dates for Tump District are requested from the relevant government department.' },
              { icon: GraduationCap, title: 'Education development', body: 'School openings, teacher appointments and enrolment data require official verification before publication.' },
              { icon: Landmark, title: 'Official announcements', body: 'Links to official notifications and gazettes will be added as they are located and reviewed.' },
            ].map((item) => (
              <div key={item.title} className="surface p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-forest-900 dark:text-sand-100"><item.icon size={17} className="text-gold-600" />{item.title}</h3>
                <p className="body-copy mt-2 text-sm">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
