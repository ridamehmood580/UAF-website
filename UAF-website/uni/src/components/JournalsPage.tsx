'use client';

import React, { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, BookOpen, ExternalLink, FlaskConical, Leaf } from 'lucide-react';

const journals = [
  { name: 'Journal of Agricultural Policy and Food Security', short: 'APFS', url: 'https://web.uaf.edu.pk/Contents/journal/jou_APFS.html', category: 'Agriculture & food security', featured: true },
  { name: 'Pakistan Veterinary Journal', url: 'https://www.pvj.com.pk/', category: 'Veterinary sciences', detail: 'Impact Factor: 1.175' },
  { name: 'Pakistan Journal of Agricultural Sciences', url: 'https://pakjas.com.pk/', category: 'Agricultural sciences', detail: 'Impact Factor: 1.054' },
  { name: 'International Journal of Agriculture and Biology', short: 'IJAB', url: 'https://www.fspublishers.org/IJAB-Archives.php', category: 'Agriculture & biology', detail: 'Impact Factor: 0.902' },
  { name: 'Pakistan Entomologist', url: 'https://pakentomol.com/', category: 'Entomology' },
  { name: 'Pakistan Journal of Phytopathology', url: 'https://pjp.pakps.com/', category: 'Plant pathology' },
  { name: 'Soil and Environment', url: 'https://se.org.pk/', category: 'Soil & environment' }
];

const apfsAreas = [
  'Crop production systems', 'Food quality and safety', 'Food access and distribution', 'Fruits and vegetables',
  'Biotechnology and breeding', 'Value chains', 'Sustainable agriculture', 'Livestock and animal nutrition',
  'Land policy and soil fertility', 'Plant protection', 'Climate and environment', 'Water management',
  'Agricultural finance and trade', 'Gender and agricultural development', 'Agricultural research policy'
];

const apfsPapers = [
  { title: 'HOT OR NOT: CHANCES OF SUCCESS FOR THE LAUNCH OF THE RED CHILLI FUTURES CONTRACT BY THE PAKISTAN MERCANTILE EXCHANGE', url: 'https://web.uaf.edu.pk/Contents/journal/Files/APFS-1-1-1-11.pdf' },
  { title: 'COMBINING ABILITY ASSESSMENTS FOR YIELD AND YIELD CONTRIBUTING TRAITS IN WHEAT (Triticum aestivum L.) HYBRIDS UNDER LATE PLANTING', url: 'https://web.uaf.edu.pk/Contents/journal/Files/Papers/APFS_1-1_12-17.pdf' },
  { title: 'SKILLS UPGRADING AND VALUE CHAIN DEVELOPMENT: A CASE OF PAKISTAN MANGO INDUSTRY', url: 'https://web.uaf.edu.pk/Contents/journal/Files/Papers/APFS_1-1_18-24.pdf' },
  { title: 'FOOD AND NUTRITIONAL SECURITY OF PREGNANT WOMEN IN RURAL AREAS: THE CASE OF DISTRICT LAHORE, PAKISTAN', url: 'https://web.uaf.edu.pk/Contents/journal/Files/Papers/APFS_1-1_25-30.pdf' }
];

export const JournalsPage: React.FC = () => {
  const [section, setSection] = useState<'list' | 'apfs'>('list');
  const [apfsSection, setApfsSection] = useState<'overview' | 'volume' | 'board'>('overview');
  return <main className="min-h-screen w-full overflow-x-hidden bg-[#f8f9fa] font-sans text-stone-900">
    <section className="relative flex min-h-[340px] items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white sm:min-h-[390px]">
      <div className="absolute inset-0"><img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad campus" className="h-full w-full scale-105 object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/80 via-[#071b2d]/55 to-[#071b2d]/30"/></div>
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300"><BookOpen className="h-4 w-4"/>Research & scholarship</span>
        <h1 className="mt-5 font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">UAF <span className="font-medium italic text-[#e8a62a]">Journals</span></h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white">Explore scholarly journals associated with the University and discover the Journal of Agricultural Policy and Food Security.</p>
      </div>
    </section>

    <section className="mx-auto w-full max-w-[1400px] px-4 pb-16 pt-0 sm:px-6 lg:px-8">
      <nav aria-label="Journal sections" className="relative z-20 mx-auto -mt-9 mb-10 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#c99738] bg-[#071b2d] p-2 shadow-xl shadow-slate-900/25 sm:mb-16 sm:gap-3">
        <button type="button" onClick={() => setSection('list')} aria-current={section === 'list' ? 'page' : undefined} className={'rounded-full px-5 py-2.5 text-sm font-bold transition sm:px-7 ' + (section === 'list' ? 'bg-[#1e3a7a] text-white ring-1 ring-[#4c75bb]' : 'text-white/90 hover:bg-white/10')}>Journals List</button>
        <button type="button" onClick={() => setSection('apfs')} aria-current={section === 'apfs' ? 'page' : undefined} className={'rounded-full px-5 py-2.5 text-sm font-bold transition sm:px-7 ' + (section === 'apfs' ? 'bg-[#1e3a7a] text-white ring-1 ring-[#4c75bb]' : 'text-white/90 hover:bg-white/10')}>APFS</button>
      </nav>

      {section === 'list' ? <div>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c99738]">Scholarly publications</p><h2 className="mt-2 text-2xl font-bold text-[#163887] sm:text-3xl">Journals List</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">Browse journals listed by the University and open a journal’s website.</p></div><div className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-600 shadow-sm">{journals.length} journals</div></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{journals.map((journal, index) => <article key={journal.name} className={'group flex min-h-56 flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ' + (journal.featured ? 'border-[#c99738]/70 ring-1 ring-[#c99738]/20' : 'border-stone-200')}><div className="flex items-start justify-between gap-3"><span className={'flex h-12 w-12 items-center justify-center rounded-xl ' + (journal.featured ? 'bg-[#071b2d] text-amber-300' : 'bg-blue-50 text-[#163887]')}>{journal.featured ? <Leaf className="h-6 w-6"/> : <BookOpen className="h-6 w-6"/>}</span><span className="text-xs font-bold tracking-widest text-[#c99738]">{String(index + 1).padStart(2, '0')}</span></div><p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-stone-500">{journal.category}</p><h3 className="mt-1 text-lg font-extrabold leading-snug text-[#163887]">{journal.name}{journal.short && <span className="ml-1">({journal.short})</span>}</h3>{journal.detail && <p className="mt-2 text-sm text-stone-500">{journal.detail}</p>}<a href={journal.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-[#163887] hover:text-[#c99738]">Open journal <ArrowUpRight className="ml-auto h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></a></article>)}</div>
      </div> : <>
        <nav aria-label="APFS sections" className="mb-6 flex flex-wrap gap-2 border-b border-stone-200 pb-4">{([
          ['overview', 'Overview'], ['volume', 'Vol. 1(1)'], ['board', 'Editorial Board']
        ] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={apfsSection === key} onClick={() => setApfsSection(key)} className={'rounded-full px-4 py-2 text-sm font-bold transition ' + (apfsSection === key ? 'bg-[#163887] text-white shadow-sm' : 'bg-white text-[#163887] hover:bg-blue-50')}>{label}</button>)}</nav>

        {apfsSection === 'overview' ? <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"><div className="grid lg:grid-cols-[minmax(0,1fr)_330px]"><div className="p-6 sm:p-9"><span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800"><FlaskConical className="h-4 w-4"/>UAF scholarly journal</span><h2 className="mt-5 max-w-3xl text-2xl font-extrabold leading-tight text-[#163887] sm:text-3xl">Journal of Agricultural Policy and Food Security <span className="text-[#c99738]">(APFS)</span></h2><p className="mt-5 text-sm leading-7 text-stone-600">APFS provides a scholarly forum for agricultural policy and food security. It publishes refereed research across sustainable crop production, agricultural development, food access, nutrition, and the social and economic dimensions of agriculture.</p><p className="mt-3 text-sm leading-7 text-stone-600">The journal welcomes multidisciplinary work exploring the physical, biological, socioeconomic, and political factors that shape food production and access to a healthy diet.</p><a href="https://web.uaf.edu.pk/Contents/journal/jou_APFS.html" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#163887] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#071b2d]">APFS journal page <ExternalLink className="h-4 w-4"/></a></div><aside className="bg-[#071b2d] p-6 text-white sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Research areas</p><h3 className="mt-2 text-xl font-bold">Scope of APFS</h3><div className="mt-5 flex flex-wrap gap-2">{apfsAreas.map((area) => <span key={area} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white/90">{area}</span>)}</div></aside></div></div>
          : apfsSection === 'volume' ? <section><div className="mb-5"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c99738]">APFS archive</p><h2 className="mt-2 text-2xl font-bold text-[#163887]">Volume 1, Issue 1</h2><p className="mt-2 text-sm text-stone-600">Published research articles from the first issue.</p></div><div className="grid gap-4 md:grid-cols-2">{apfsPapers.map((paper, index) => <article key={paper.url} className="flex min-h-48 flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"><span className="text-xs font-bold tracking-widest text-[#c99738]">ARTICLE {String(index + 1).padStart(2, '0')}</span><h3 className="mt-3 text-base font-bold leading-6 text-[#163887]">{paper.title}</h3><a href={paper.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-[#163887] hover:text-[#c99738]"><ArrowDownToLine className="h-4 w-4"/>Download article (PDF)</a></article>)}</div></section>
            : <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c99738]">APFS governance</p><h2 className="mt-2 text-2xl font-bold text-[#163887]">Editorial Board</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">View the Editorial Board section on the official APFS site.</p><a href="https://web.uaf.edu.pk/Contents/journal/jou_board.html" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#163887] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#071b2d]">Open Editorial Board <ExternalLink className="h-4 w-4"/></a></section>}
      </>}
    </section>
  </main>;
};
