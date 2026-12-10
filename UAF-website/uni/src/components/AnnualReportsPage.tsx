'use client';

import React from 'react';
import { ArrowDownToLine, ArrowUpRight, BookOpen, FileText } from 'lucide-react';

const reports = [
  { year: '2024–25', url: 'https://web.uaf.edu.pk/UploadFiles/UAFAnualReport/6d5d050a-e600-408e-9c1d-d2bf940153d9.pdf', latest: true },
  { year: '2023–24', url: 'https://web.uaf.edu.pk/UploadFiles/UAFAnualReport/f2731007-b446-4711-82ff-a87dc7f69b26.pdf' },
  { year: '2022–23', url: 'https://web.uaf.edu.pk/UploadFiles/UAFAnualReport/7de15838-ed8c-4749-896a-0024bdf5c193.pdf' },
  { year: '2021–22', url: 'https://web.uaf.edu.pk/UploadFiles/UAFAnualReport/26d999b0-df1f-4ef6-b91e-a88e4357954e.pdf' },
  { year: '2020–21', url: 'https://web.uaf.edu.pk/UploadFiles/UAFAnualReport/6a8a5d09-7c9b-4d22-8a01-4421164fdefc.pdf' },
  { year: '2019–20', url: 'https://web.uaf.edu.pk/UploadFiles/UAFAnualReport/1ec074a0-00b7-414b-929a-e8b6fbe6932e.pdf' }
];

export const AnnualReportsPage: React.FC = () => (
  <main className="min-h-screen w-full overflow-x-hidden bg-[#f8f9fa] font-sans text-stone-900">
    <section className="relative flex min-h-[380px] items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white sm:min-h-[440px]">
      <div className="absolute inset-0">
        <img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad campus" className="h-full w-full scale-105 object-cover object-center"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/75 via-[#071b2d]/50 to-[#071b2d]/25"/>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-4">
          <span className="inline-flex rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">University publications</span>
          <h1 className="font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">Annual <span className="font-medium italic text-[#e8a62a]">Reports</span></h1>
          <p className="max-w-3xl text-base leading-7 text-white">Explore the University of Agriculture Faisalabad’s published annual reports, with academic, research, and administrative highlights from each year.</p>
        </div>
      </div>
    </section>

    <section className="mx-auto w-full max-w-[1400px] px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c99738]">Report archive</p>
          <h2 className="mt-2 text-2xl font-bold text-[#163887] sm:text-3xl">University annual reports</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">Download a report to read the University’s yearly record of activities and progress.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-600 shadow-sm"><BookOpen className="h-4 w-4 text-[#163887]"/>{reports.length} reports</div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <article key={report.year} className={'group flex min-h-56 flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ' + (report.latest ? 'border-[#c99738]/70 ring-1 ring-[#c99738]/20' : 'border-stone-200')}>
            <div className="flex items-start justify-between gap-3">
              <span className={'flex h-12 w-12 items-center justify-center rounded-xl ' + (report.latest ? 'bg-[#071b2d] text-amber-300' : 'bg-blue-50 text-[#163887]')}><FileText className="h-6 w-6"/></span>
              {report.latest && <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-800">Latest report</span>}
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-stone-500">Reporting year</p>
            <h3 className="mt-1 text-xl font-extrabold text-[#163887]">{report.year}</h3>
            <a href={report.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#163887] hover:text-[#c99738] focus:outline-none focus:ring-2 focus:ring-[#163887]" aria-label={'Download UAF Annual Report ' + report.year}>
              <ArrowDownToLine className="h-4 w-4"/>Download report<ArrowUpRight className="ml-auto h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
            </a>
            <span className="sr-only">PDF opens in a new tab</span>
          </article>
        ))}
      </div>
      <p className="mt-6 text-xs leading-5 text-stone-500">Report titles and PDF links are drawn from the UAF Annual Reports archive.</p>
    </section>
  </main>
);
