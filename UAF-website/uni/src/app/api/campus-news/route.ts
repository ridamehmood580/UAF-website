import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const archiveUrl = 'https://web.uaf.edu.pk/CampusNews/ViewCampusNews?iYear=0';

const decodeHtml = (value: string) => value
  .replace(/&amp;/g, '&')
  .replace(/&nbsp;/g, ' ')
  .replace(/&#39;|&#x27;/gi, "'")
  .replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>');

export async function GET() {
  try {
    const response = await fetch(archiveUrl, {
      headers: { Accept: 'text/html' },
      next: { revalidate: 3600 }
    });
    if (!response.ok) throw new Error('UAF Campus News archive returned ' + response.status);

    const html = await response.text();
    const items = new Map<string, { title: string; date: string; year: number; url: string }>();
    const cards = html.matchAll(/<div\s+class=["']course-conten["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi);

    for (const match of cards) {
      const card = match[1];
      const titleMatch = card.match(/<h5[^>]*>\s*<a[^>]*href=["']([^"']+\.pdf)["'][^>]*>([\s\S]*?)<\/a>/i);
      const dateMatch = card.match(/\b(\d{1,2}\/\d{1,2}\/\d{4})\b/);
      if (!titleMatch || !dateMatch) continue;

      const title = decodeHtml(titleMatch[2].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')).trim();
      const [month, day, year] = dateMatch[1].split('/').map(Number);
      const date = year + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
      const url = new URL(titleMatch[1], archiveUrl).href;
      items.set(url, { title, date, year, url });
    }

    const reports = Array.from(items.values()).sort((a, b) =>
      b.date.localeCompare(a.date) || b.title.localeCompare(a.title, undefined, { numeric: true })
    );
    return NextResponse.json({ items: reports }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch (error) {
    console.error('Could not load the UAF Campus News archive:', error);
    return NextResponse.json({ error: 'Campus News archive is temporarily unavailable.' }, { status: 502 });
  }
}
