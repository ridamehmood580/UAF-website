import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const archiveUrl = 'https://web.uaf.edu.pk/News/AllNews?iYear=0';

const decodeHtml = (value: string) => value
  .replace(/&amp;/g, '&')
  .replace(/&nbsp;/g, ' ')
  .replace(/&#39;|&#x27;/gi, "'")
  .replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
  .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)));

const cleanText = (value: string) => decodeHtml(value.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]*>/g, ' '))
  .replace(/[\u00a0\s]+/g, ' ').trim();

export async function GET() {
  try {
    const responses = await Promise.all(Array.from({ length: 15 }, (_, index) => 2026 - index).map(async (year) => {
      const response = await fetch(`https://web.uaf.edu.pk/News/AllNews?iYear=${year}`, {
        headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0' },
        next: { revalidate: 3600 }
      });
      if (!response.ok) throw new Error(`UAF News archive (${year}) returned ${response.status}`);
      return response.text();
    }));
    const items = new Map<string, { title: string; summary: string; date: string; year: number; time: string; location: string; url: string }>();
    for (const html of responses) {
      const entries = [...html.matchAll(/<h5\b[\s\S]*?<\/h5>/gi)];
      for (let index = 0; index < entries.length; index += 1) {
        const start = entries[index].index ?? 0;
        const end = entries[index + 1]?.index ?? Math.min(html.length, start + 12000);
        const chunk = html.slice(start, end);
        const titleLink = entries[index][0].match(/<a\b[^>]*href=["']([^"']*NewsDetail[^"']*)["'][^>]*>([\s\S]*?)<\/a>/i);
        const dateMatch = chunk.match(/\b(\d{1,2}\/\d{1,2}\/\d{4})\b/);
        if (!titleLink || !dateMatch) continue;

        const title = cleanText(titleLink[2]);
        if (!title) continue;
        const [, month, day, yearText] = dateMatch[1].match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)!;
        const year = Number(yearText);
        const date = `${yearText}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
        const summaryMatch = chunk.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
        const paragraphs = [...chunk.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((match) => cleanText(match[1])).filter(Boolean);
        const metadata = paragraphs.join(' ');
        const time = metadata.match(/\b\d{1,2}:\d{2}\s*(?:AM|PM)\b/i)?.[0] || '';
        const location = metadata.match(/(?:location|venue)\s*:?\s*([^|•\n]{2,100})/i)?.[1]?.trim() || '';
        const summary = cleanText(summaryMatch?.[1] || '').slice(0, 420);
        const url = new URL(titleLink[1], archiveUrl).href;
        items.set(url, { title, summary, date, year, time, location, url });
      }
    }

    const news = [...items.values()].sort((a, b) => b.date.localeCompare(a.date) || b.title.localeCompare(a.title));
    return NextResponse.json({ items: news, years: [...new Set(news.map((item) => item.year))].sort((a, b) => b - a) }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch (error) {
    console.error('Could not load the UAF News and Events archive:', error);
    return NextResponse.json({ error: 'News and Events are temporarily unavailable.' }, { status: 502 });
  }
}
