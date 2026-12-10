import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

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

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: 'Invalid news story ID.' }, { status: 400 });

  try {
    const url = `https://web.uaf.edu.pk/News/NewsDetail/${id}`;
    const response = await fetch(url, { headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0' }, next: { revalidate: 3600 } });
    if (!response.ok) throw new Error('UAF news story returned ' + response.status);
    const html = await response.text();
    const paragraphs = [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((match) => cleanText(match[1]))
      .filter((text) => text.length > 70 && !/[©]|all rights reserved|working hours|zip code/i.test(text) && !/^university of agriculture, agriculture university road/i.test(text));
    return NextResponse.json({ paragraphs }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch (error) {
    console.error('Could not load UAF news story ' + id + ':', error);
    return NextResponse.json({ error: 'This UAF news story is temporarily unavailable.' }, { status: 502 });
  }
}
