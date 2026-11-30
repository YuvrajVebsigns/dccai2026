import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NextResponse } from 'next/server';

export async function GET() {
  const candidates = [
    join(/* turbopackIgnore: true */ process.cwd(), 'public', 'download-report.pdf'),
    join(
      /* turbopackIgnore: true */ process.cwd(),
      'public',
      'assets',
      'Survey',
      'download-report.pdf',
    ),
    join(/* turbopackIgnore: true */ process.cwd(), 'reports', 'download-report.pdf'),
  ];

  for (const p of candidates) {
    if (!existsSync(p)) continue;

    const buffer = readFileSync(p);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Length': String(buffer.length),
        'Content-Disposition': 'attachment; filename="Business-Pulse-Report.pdf"',
      },
    });
  }

  return NextResponse.json({ error: 'Report not found on server' }, { status: 404 });
}
