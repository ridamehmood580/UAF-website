import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  try {
    const path = new URL(request.url).searchParams.get('path') || '';
    if (!/^\/UploadFiles\/Announcements\/[\w.-]+\.pdf$/i.test(path)) {
      return NextResponse.json({ error: 'Invalid job document.' }, { status: 400 });
    }
    const response = await fetch(new URL(path, 'https://web.uaf.edu.pk'), { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error(`UAF job document returned ${response.status}`);
    return new NextResponse(response.body, {
      headers: {
        'Content-Type': response.headers.get('content-type') || 'application/pdf',
        'Content-Disposition': 'inline; filename="uaf-job-advertisement-and-application-form.pdf"',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Could not load UAF job document:', error);
    return NextResponse.json({ error: 'The application document is temporarily unavailable.' }, { status: 502 });
  }
}
