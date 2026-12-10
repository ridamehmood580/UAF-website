'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, Clock3, LoaderCircle, MapPin, Newspaper, Search } from 'lucide-react';

type NewsItem = { title: string; summary: string; date: string; year: number; time: string; location: string; url: string };
const PAGE_SIZE = 24;
const prettyDate = (date: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date + 'T00:00:00'));
const storyHref = (item: NewsItem) => {
  const id = item.url.match(/NewsDetail\/(\d+)/i)?.[1];
  if (!id) return '/?page=news-and-events';
  const params = new URLSearchParams({ id, title: item.title, date: item.date, summary: item.summary });
  return `/?page=news-detail&${params.toString()}`;
};

export const NewsAndEventsPage: React.FC = () => {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [year, setYear] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    fetch('/api/news-events', { cache: 'no-store' })
      .then(async (response) => { if (!response.ok) throw new Error('Could not load news.'); return response.json(); })
      .then((data) => { if (!cancelled) setItems(Array.isArray(data.items) ? data.items : []); })
      .catch(() => { if (!cancelled) setError('News and Events are temporarily unavailable. Please try again.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [retry]);

  const years = useMemo(() => [...new Set(items.map((item) => item.year))].sort((a, b) => b - a), [items]);
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return items.filter((item) => (year === 'all' || item.year === year) && (!search || `${item.title} ${item.summary} ${item.location} ${item.date}`.toLowerCase().includes(search)));
  }, [items, query, year]);
  const featured = filtered[0];
  useEffect(() => setVisibleCount(PAGE_SIZE), [year, query]);

  return <main className="min-h-screen w-full overflow-x-hidden bg-[#f8f9fa] font-sans text-stone-900">
    <section className="relative flex min-h-[380px] items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white sm:min-h-[440px]">
      <div className="absolute inset-0"><img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad campus" className="h-full w-full scale-105 object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/75 via-[#071b2d]/50 to-[#071b2d]/25"/></div>
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-4">
          <span className="inline-flex rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">University life · stories & gatherings</span>
          <h1 className="font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">News <span className="font-medium italic text-[#e8a62a]">& Events</span></h1>
          <p className="max-w-3xl text-base leading-7 text-white">Discover the latest stories, announcements, and events from across the University of Agriculture Faisalabad.</p>
        </div>
      </div>
    </section>

    <section className="mx-auto w-full max-w-[1400px] px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c99738]">From around campus</p><h2 className="mt-2 text-2xl font-bold text-[#163887] sm:text-3xl">Latest stories</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">Browse campus news by year or search the archive by title or topic.</p></div><div className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-600 shadow-sm" aria-live="polite">{loading ? 'Loading stories…' : `${items.length.toLocaleString()} stories`}</div></div>

      <div className="mb-5 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5"><div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div className="flex flex-wrap gap-2" aria-label="Filter stories by year"><button type="button" aria-pressed={year === 'all'} onClick={() => setYear('all')} className={'rounded-full px-4 py-2 text-sm font-bold transition ' + (year === 'all' ? 'bg-[#071b2d] text-white' : 'bg-stone-100 text-stone-600 hover:bg-blue-50 hover:text-[#163887]')}>All years</button>{years.map((itemYear) => <button key={itemYear} type="button" aria-pressed={year === itemYear} onClick={() => setYear(itemYear)} className={'rounded-full px-4 py-2 text-sm font-bold transition ' + (year === itemYear ? 'bg-[#071b2d] text-white' : 'bg-stone-100 text-stone-600 hover:bg-blue-50 hover:text-[#163887]')}>{itemYear}</button>)}</div><label className="relative block w-full lg:max-w-xs"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"/><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search news and events" className="w-full rounded-lg border border-stone-200 bg-[#f8f9fa] py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-[#163887] focus:ring-2 focus:ring-[#163887]/15"/></label></div></div>

      {error ? <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center"><p className="font-semibold text-amber-950">{error}</p><button type="button" onClick={() => setRetry((value) => value + 1)} className="mt-4 rounded-lg bg-[#071b2d] px-4 py-2 text-sm font-bold text-white hover:bg-[#163887]">Try again</button></div> : loading ? <div className="flex min-h-48 items-center justify-center gap-3 rounded-2xl border border-stone-200 bg-white text-sm font-semibold text-stone-600"><LoaderCircle className="h-5 w-5 animate-spin text-[#163887]"/>Loading news and events…</div> : filtered.length === 0 ? <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-stone-600">No stories match this search.</div> : <>
        {featured && <article className="mb-5 overflow-hidden rounded-2xl border border-[#c99738]/60 bg-white shadow-sm"><div className="grid md:grid-cols-[minmax(0,1fr)_280px]"><div className="p-6 sm:p-8"><span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">Latest story · {featured.year}</span><h3 className="mt-4 text-2xl font-extrabold leading-snug text-[#163887] sm:text-3xl">{featured.title}</h3><p className="mt-3 flex items-center gap-2 text-sm text-stone-600"><CalendarDays className="h-4 w-4 text-[#c99738]"/>{prettyDate(featured.date)}{featured.time && <><Clock3 className="ml-2 h-4 w-4 text-[#c99738]"/>{featured.time}</>}</p>{featured.summary && <p className="mt-4 max-w-3xl text-sm leading-6 text-stone-600">{featured.summary}</p>}{featured.location && <p className="mt-3 flex items-center gap-2 text-sm text-stone-500"><MapPin className="h-4 w-4 text-[#c99738]"/>{featured.location}</p>}<a href={storyHref(featured)} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#163887] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#071b2d]">Read story <ArrowRight className="h-4 w-4"/></a></div><div className="flex min-h-44 items-center justify-center bg-gradient-to-br from-[#071b2d] to-[#163887] p-8 text-amber-300"><Newspaper className="h-20 w-20" strokeWidth={1.25}/></div></div></article>}
        <div className="mb-4 flex items-center justify-between text-sm text-stone-500"><span>{filtered.length.toLocaleString()} {filtered.length === 1 ? 'story' : 'stories'} found</span><span>{year === 'all' ? 'All years' : year}</span></div>
        {filtered.slice(1, visibleCount + 1).length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.slice(1, visibleCount + 1).map((item) => <article key={item.url} className="flex min-h-64 flex-col rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#c99738]/70 hover:shadow-md"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#163887]"><Newspaper className="h-5 w-5"/></span><p className="mt-4 flex items-center gap-2 text-xs font-semibold text-stone-500"><CalendarDays className="h-3.5 w-3.5 text-[#c99738]"/>{prettyDate(item.date)}{item.time && <><span>·</span>{item.time}</>}</p><h3 className="mt-2 text-lg font-bold leading-snug text-[#163887]">{item.title}</h3>{item.summary && <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">{item.summary}</p>}{item.location && <p className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-stone-500"><MapPin className="h-3.5 w-3.5 text-[#c99738]"/>{item.location}</p>}<a href={storyHref(item)} className="mt-auto inline-flex items-center gap-2 border-t border-stone-100 pt-4 text-sm font-bold text-[#163887] hover:text-[#c99738]">Read story <ArrowRight className="h-4 w-4"/></a></article>)}</div>}
        {filtered.length > visibleCount + 1 && <div className="mt-7 text-center"><button type="button" onClick={() => setVisibleCount((value) => value + PAGE_SIZE)} className="rounded-lg border border-[#163887] bg-white px-5 py-2.5 text-sm font-bold text-[#163887] transition hover:bg-[#071b2d] hover:text-white">Show more stories</button></div>}
      </>}
    </section>
  </main>;
};
