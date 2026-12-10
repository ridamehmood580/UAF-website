'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, CalendarDays, CloudSun, LoaderCircle, Search } from 'lucide-react';

type Bulletin = {
  title: string;
  year: number;
  month: string;
  url: string;
  fileType: string;
};

const PAGE_SIZE = 24;

export const AgrometBulletinPage: React.FC = () => {
  const [bulletins, setBulletins] = useState<Bulletin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    fetch('/api/agromet-bulletin', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Could not load Agromet Bulletin.');
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setBulletins(Array.isArray(data.items) ? data.items : []);
      })
      .catch(() => {
        if (!cancelled) setError('Agromet Bulletin is temporarily unavailable. Please try again.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [retry]);

  const years = useMemo(() => [...new Set(bulletins.map((bulletin) => bulletin.year))].sort((a, b) => b - a), [bulletins]);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return bulletins.filter((bulletin) =>
      (selectedYear === 'all' || bulletin.year === selectedYear) &&
      (!query || (bulletin.title + ' ' + bulletin.month + ' ' + bulletin.year).toLowerCase().includes(query))
    );
  }, [bulletins, search, selectedYear]);
  const featured = filtered[0];
  const visibleBulletins = filtered.slice(1, visibleCount + 1);

  useEffect(() => setVisibleCount(PAGE_SIZE), [search, selectedYear]);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f8f9fa] font-sans text-stone-900">
      <section className="relative flex min-h-[380px] items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white sm:min-h-[440px]">
        <div className="absolute inset-0">
          <img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad campus" className="h-full w-full scale-105 object-cover object-center"/>
          <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/75 via-[#071b2d]/50 to-[#071b2d]/25"/>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <span className="inline-flex rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">Weather &amp; climate information</span>
            <h1 className="font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">Agromet <span className="font-medium italic text-[#e8a62a]">Bulletin</span></h1>
            <p className="max-w-3xl text-base leading-7 text-white">Monthly agrometeorological bulletins from the University of Agriculture Faisalabad archive.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c99738]">Monthly publications</p>
            <h2 className="mt-2 text-2xl font-bold text-[#163887] sm:text-3xl">Bulletin archive</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">Browse bulletins by year or search by month. Open the original file from each card.</p>
          </div>
          <div className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-600 shadow-sm" aria-live="polite">
            {loading ? 'Loading archive…' : bulletins.length.toLocaleString() + ' bulletins'}
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Filter bulletins by year">
              <button type="button" aria-pressed={selectedYear === 'all'} onClick={() => setSelectedYear('all')} className={'rounded-full px-4 py-2 text-sm font-bold transition ' + (selectedYear === 'all' ? 'bg-[#071b2d] text-white' : 'bg-stone-100 text-stone-600 hover:bg-blue-50 hover:text-[#163887]')}>All years</button>
              {years.map((year) => <button key={year} type="button" aria-pressed={selectedYear === year} onClick={() => setSelectedYear(year)} className={'rounded-full px-4 py-2 text-sm font-bold transition ' + (selectedYear === year ? 'bg-[#071b2d] text-white' : 'bg-stone-100 text-stone-600 hover:bg-blue-50 hover:text-[#163887]')}>{year}</button>)}
            </div>
            <label className="relative block w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"/>
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search month or year" className="w-full rounded-lg border border-stone-200 bg-[#f8f9fa] py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-[#163887] focus:ring-2 focus:ring-[#163887]/15"/>
            </label>
          </div>
        </div>

        {error ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
            <p className="font-semibold text-amber-950">{error}</p>
            <button type="button" onClick={() => setRetry((value) => value + 1)} className="mt-4 rounded-lg bg-[#071b2d] px-4 py-2 text-sm font-bold text-white hover:bg-[#163887]">Try again</button>
          </div>
        ) : loading ? (
          <div className="flex min-h-48 items-center justify-center gap-3 rounded-2xl border border-stone-200 bg-white text-sm font-semibold text-stone-600">
            <LoaderCircle className="h-5 w-5 animate-spin text-[#163887]"/>Loading all bulletin years…
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-stone-600">No bulletins match this search.</div>
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between text-sm text-stone-500">
              <span>{filtered.length.toLocaleString()} {filtered.length === 1 ? 'bulletin' : 'bulletins'} found</span>
              <span>{selectedYear === 'all' ? 'All years' : selectedYear}</span>
            </div>

            {featured && (
              <article className="mb-5 grid overflow-hidden rounded-2xl border border-[#c99738]/60 bg-white shadow-sm md:grid-cols-[minmax(0,1fr)_260px]">
                <div className="p-6 sm:p-8">
                  <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">Latest bulletin · {featured.year}</span>
                  <h3 className="mt-4 text-2xl font-extrabold text-[#163887]">{featured.title}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-stone-600"><CalendarDays className="h-4 w-4 text-[#c99738]"/>{featured.month ? featured.month + ' ' : ''}{featured.year}</p>
                  <a href={featured.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#163887] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#071b2d]"><ArrowDownToLine className="h-4 w-4"/>Open bulletin</a>
                </div>
                <div className="flex items-center justify-center bg-gradient-to-br from-[#071b2d] to-[#163887] p-8 text-amber-300"><CloudSun className="h-20 w-20" strokeWidth={1.25}/></div>
              </article>
            )}

            {visibleBulletins.length > 0 && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleBulletins.map((bulletin) => (
                <article key={bulletin.url} className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-[#c99738]/70 hover:shadow-md">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#163887]"><CloudSun className="h-5 w-5"/></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold text-[#163887]">{bulletin.title}</h3>
                    <p className="mt-1 text-xs text-stone-500">{bulletin.month ? bulletin.month + ' ' : ''}{bulletin.year} · {bulletin.fileType}</p>
                  </div>
                  <a href={bulletin.url} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold text-[#163887] hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-[#163887]" aria-label={'Open ' + bulletin.title}>
                    <ArrowDownToLine className="h-4 w-4"/>{bulletin.fileType}
                  </a>
                </article>
              ))}
            </div>}

            {filtered.length > visibleCount + 1 && <div className="mt-7 text-center">
              <button type="button" onClick={() => setVisibleCount((value) => value + PAGE_SIZE)} className="rounded-lg border border-[#163887] bg-white px-5 py-2.5 text-sm font-bold text-[#163887] transition hover:bg-[#071b2d] hover:text-white">Show more bulletins</button>
            </div>}
          </>
        )}
      </section>
    </main>
  );
};
