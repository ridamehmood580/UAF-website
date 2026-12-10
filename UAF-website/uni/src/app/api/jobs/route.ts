import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const sourceUrl = 'https://web.uaf.edu.pk/Jobs';
const clean = (value: string) => value
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#39;|&#x27;/gi, "'")
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/[\u00a0\s]+/g, ' ').trim();

export async function GET() {
  try {
    const response = await fetch(sourceUrl, {
      headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0' },
      next: { revalidate: 1800 },
    });
    if (!response.ok) throw new Error(`UAF Jobs returned ${response.status}`);
    const html = await response.text();
    const openingStart = html.search(/Current Job Openings/i);
    const openingsHtml = openingStart >= 0 ? html.slice(openingStart) : html;
    const links = [...openingsHtml.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)];
    const jobs = links.flatMap((link, index) => {
      const label = clean(link[2]);
      const href = link[1];
      if (!/ads\s*&?\s*application|application form|job advertisement/i.test(label) && !/\.pdf(?:[?#]|$)/i.test(href)) return [];
      const previous = openingsHtml.slice(0, link.index ?? 0);
      const titleMatches = [...previous.matchAll(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/gi)];
      const title = clean(titleMatches.at(-1)?.[1] || 'Current UAF job opening');
      const absoluteUrl = new URL(href, sourceUrl).href;
      return [{
        id: `${index}-${absoluteUrl}`,
        title,
        department: 'University of Agriculture, Faisalabad',
        appointment: 'Regular appointment',
        eligibility: 'Applications are invited from Pakistani Nationals.',
        documentLabel: label || 'Advertisement & application form',
        documentUrl: `/api/jobs/document?path=${encodeURIComponent(new URL(absoluteUrl).pathname)}`,
      }];
    });
    return NextResponse.json({ intro: 'Join the University of Agriculture, Faisalabad and become part of an institution committed to excellence in education, research and innovation.', items: jobs }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch (error) {
    console.error('Could not load UAF job openings:', error);
    return NextResponse.json({ error: 'Job openings are temporarily unavailable.' }, { status: 502 });
  }
}
