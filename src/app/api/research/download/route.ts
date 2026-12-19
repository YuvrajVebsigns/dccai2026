import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NextResponse } from 'next/server';

function createDownloadResponse(buffer: Buffer) {
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Length': String(buffer.length),
      'Content-Disposition': 'attachment; filename="Business-Pulse-Report.pdf"',
    },
  });
}

export async function GET() {
  const publicReportPath = join(process.cwd(), 'public', 'download-report.pdf');
  if (existsSync(publicReportPath)) return createDownloadResponse(readFileSync(publicReportPath));

  const surveyReportPath = join(process.cwd(), 'public', 'assets', 'Survey', 'download-report.pdf');
  if (existsSync(surveyReportPath)) return createDownloadResponse(readFileSync(surveyReportPath));

  const reportsDirectoryPath = join(process.cwd(), 'reports', 'download-report.pdf');
  if (existsSync(reportsDirectoryPath)) {
    return createDownloadResponse(readFileSync(reportsDirectoryPath));
  }

  return NextResponse.json({ error: 'Report not found on server' }, { status: 404 });
}
