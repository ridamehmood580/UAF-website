import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const archiveUrl = 'https://web.uaf.edu.pk/Main/AgrometBuletin?iYear=0';
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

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
    if (!response.ok) throw new Error('UAF Agromet Bulletin archive returned ' + response.status);

    const html = await response.text();
    const items = new Map<string, { title: string; year: number; month: string; url: string; fileType: string }>();
    const cards = html.matchAll(/<div\s+class=["']course-conten["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi);

    for (const match of cards) {
      const card = match[1];
      const titleMatch = card.match(/<h5[^>]*>\s*<a[^>]*href=["']([^"']+\.(?:pdf|xls|xlsx|docx?)(?:\?[^"']*)?)["'][^>]*>([\s\S]*?)<\/a>/i);
      if (!titleMatch) continue;

      const title = decodeHtml(titleMatch[2].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')).trim();
      const year = Number(title.match(/\b(20\d{2})\b/)?.[1]);
      if (!year) continue;
      const month = months.find((name) => title.toLowerCase().includes(name.toLowerCase())) || '';
      const url = new URL(titleMatch[1], archiveUrl).href;
      const fileType = titleMatch[1].split('?')[0].split('.').pop()?.toUpperCase() || 'FILE';
      items.set(url, { title, year, month, url, fileType });
    }

    const monthOrder = new Map(months.map((month, index) => [month, index]));
    const bulletins = Array.from(items.values()).sort((a, b) =>
      b.year - a.year || (monthOrder.get(b.month) ?? -1) - (monthOrder.get(a.month) ?? -1) || b.title.localeCompare(a.title)
    );
    return NextResponse.json({ items: bulletins }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch (error) {
    console.error('Could not load the UAF Agromet Bulletin archive:', error);
    return NextResponse.json({ error: 'Agromet Bulletin archive is temporarily unavailable.' }, { status: 502 });
  }
}
