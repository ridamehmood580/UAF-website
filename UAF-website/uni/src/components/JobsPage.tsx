'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, BriefcaseBusiness, CalendarDays, Search, Users, X } from 'lucide-react';

type Job = { id: string; title: string; department: string; appointment: string; eligibility: string; documentLabel: string; documentUrl: string };

export function JobsPage() {
  const [items, setItems] = useState<Job[]>([]);
  const [intro, setIntro] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/jobs', { cache: 'no-store' })
      .then(async (response) => { if (!response.ok) throw new Error('Could not load jobs.'); return response.json(); })
      .then((data) => { if (!cancelled) { setItems(Array.isArray(data.items) ? data.items : []); setIntro(data.intro || ''); } })
      .catch(() => { if (!cancelled) setError('Job openings are temporarily unavailable. Please try again.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.filter((item) => `${item.title} ${item.department} ${item.appointment} ${item.eligibility}`.toLowerCase().includes(term));
  }, [items, query]);

  return <main className="min-h-screen bg-[#f7f8fa] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738]/50 bg-[#071b2d] text-white sm:min-h-[430px]">
      <div className="absolute inset-0"><img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad" className="h-full w-full object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/90 via-[#071b2d]/72 to-[#071b2d]/40"/></div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 sm:px-10">
        <span className="inline-flex rounded-full border border-white/20 bg-black/35 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-amber-300">Work at UAF</span>
        <h1 className="mt-5 font-serif-heading text-4xl font-bold sm:text-5xl lg:text-6xl">Career <span className="italic text-[#e8a62a]">Opportunities</span></h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/90">{intro || 'Explore current opportunities to teach, research, and serve at the University of Agriculture, Faisalabad.'}</p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#bd8421]">Join our university</p><h2 className="mt-2 text-3xl font-extrabold text-[#173879]">Current job openings</h2><p className="mt-2 text-slate-600">Browse the active opportunities and application information.</p></div>
        <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#d9e0e8] bg-white px-4 shadow-sm focus-within:border-[#173879] md:w-80"><Search className="h-5 w-5 shrink-0 text-[#173879]"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search openings" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"/>{query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X className="h-4 w-4 text-slate-500"/></button>}</label>
      </div>
      {error ? <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center text-amber-950">{error}<div><button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-lg bg-[#173879] px-4 py-2 text-sm font-bold text-white">Try again</button></div></div>
        : loading ? <div className="grid gap-5 md:grid-cols-2">{[0,1].map((item) => <div key={item} className="h-64 animate-pulse rounded-2xl bg-white shadow-sm"/> )}</div>
        : filtered.length ? <div className="grid gap-5 md:grid-cols-2">{filtered.map((job) => <article key={job.id} className="overflow-hidden rounded-2xl border border-[#e1e6ec] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#c99738] hover:shadow-lg">
          <div className="h-1.5 bg-gradient-to-r from-[#c99738] via-[#e7b64e] to-[#173879]"/>
          <div className="p-6 sm:p-7"><div className="flex items-start justify-between gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#173879] text-[#f4bb4b]"><BriefcaseBusiness className="h-6 w-6"/></span><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">Open call</span></div>
            <h3 className="mt-5 text-2xl font-extrabold leading-tight text-[#173879]">{job.title}</h3><p className="mt-2 text-sm font-semibold text-slate-600">{job.department}</p>
            <div className="mt-5 grid gap-3 border-y border-slate-100 py-4 text-sm text-slate-700 sm:grid-cols-2"><p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#bd8421]"/>{job.appointment}</p><p className="flex items-center gap-2"><Users className="h-4 w-4 text-[#bd8421]"/>Pakistani Nationals</p></div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{job.eligibility}</p>
            <a href={job.documentUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#173879] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#102b62]"><ArrowDownToLine className="h-4 w-4 text-[#f4bb4b]"/>{job.documentLabel}</a>
          </div>
        </article>)}</div>
        : <div className="rounded-2xl border border-dashed border-[#cbd5df] bg-white px-6 py-14 text-center"><p className="font-semibold text-[#173879]">{query ? 'No openings match your search.' : 'There are no current job openings.'}</p>{query && <button type="button" onClick={() => setQuery('')} className="mt-3 text-sm font-bold text-[#a36f17] underline underline-offset-4">Clear search</button>}</div>}
    </section>
  </main>;
}
