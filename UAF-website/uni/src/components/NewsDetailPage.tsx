'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, Newspaper } from 'lucide-react';
import { LATEST_NEWS } from './CampusEventsSection';

interface NewsDetailPageProps { storyId: string; title?: string; date?: string; summary?: string; }

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ storyId, title = '', date = '', summary = '' }) => {
  const homeStory = LATEST_NEWS.find((item) => item.id === `news-${storyId}`);
  const archiveDate = date ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${date}T00:00:00`)) : '';
  const story = homeStory || (title ? {
    id: `news-${storyId}`,
    title,
    date: archiveDate,
    category: 'News and Events',
    image: '/uaf_facade_no_road.jpg',
    description: summary
  } : undefined);
  const backHref = homeStory ? '/#latest-events' : '/?page=news-and-events';
  const [articleParagraphs, setArticleParagraphs] = useState<string[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetch(`/api/news-events/${encodeURIComponent(storyId)}`, { cache: 'no-store' })
      .then(async (response) => { if (!response.ok) throw new Error('Could not load the full story'); return response.json(); })
      .then((data) => { if (!cancelled && Array.isArray(data.paragraphs)) setArticleParagraphs(data.paragraphs.filter((paragraph: string) => !/[©]|all rights reserved/i.test(paragraph))); })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, [storyId]);
  if (!story) return <main className="min-h-[60vh] bg-[#f8f9fa] px-4 py-24 text-center"><h1 className="text-3xl font-bold text-[#163887]">Story not found</h1><a href="/?page=news-and-events" className="mt-6 inline-flex items-center gap-2 font-bold text-[#163887]"><ArrowLeft className="h-4 w-4"/>Back to news and events</a></main>;

  return <main className="min-h-screen bg-[#f8f9fa] pb-16 text-stone-900">
    <section className="relative h-[300px] overflow-hidden bg-[#071b2d] sm:h-[400px] lg:h-[480px]">
      <img src={story.image} alt="" className="h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-t from-[#071b2d]/90 via-[#071b2d]/35 to-[#071b2d]/10"/>
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
        <span className="inline-flex rounded-full border border-white/25 bg-black/35 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">{story.category}</span>
        <h1 className="mt-4 max-w-4xl font-serif-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{story.title}</h1>
      </div>
    </section>

    <div className="mx-auto -mt-1 grid max-w-6xl gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
      <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9">
        <a href={backHref} className="inline-flex items-center gap-2 text-sm font-bold text-[#163887] hover:text-[#c99738]"><ArrowLeft className="h-4 w-4"/>{homeStory ? 'Back to latest news' : 'Back to news and events'}</a>
        <p className="mt-7 flex items-center gap-2 text-sm font-semibold text-stone-500"><CalendarDays className="h-4 w-4 text-[#c99738]"/>{story.date}</p>
        <div className="mt-6 flex items-center gap-3 border-b border-stone-100 pb-5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#163887]"><Newspaper className="h-5 w-5"/></span><div><p className="text-xs font-bold uppercase tracking-wider text-stone-400">University of Agriculture Faisalabad</p><p className="text-sm font-semibold text-[#163887]">Campus News</p></div></div>
        <h2 className="mt-6 text-2xl font-extrabold leading-snug text-[#163887]">{story.title}</h2>
        {(articleParagraphs.length ? articleParagraphs : [story.description]).map((paragraph, index) => <p key={index} className="mt-4 text-base leading-8 text-stone-700">{paragraph}</p>)}
      </article>
      <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c99738]">More from UAF</p><h2 className="mt-2 text-xl font-bold text-[#163887]">News and Events</h2><p className="mt-2 text-sm leading-6 text-stone-600">Browse campus announcements, achievements, and event coverage.</p><a href="/?page=news-and-events" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#163887] hover:text-[#c99738]">Explore all news <ArrowLeft className="h-4 w-4 rotate-180"/></a></aside>
    </div>
  </main>;
};
