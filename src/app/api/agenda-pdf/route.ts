import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ALLOWED_HOST = 'coremediagroup.sgp1.digitaloceanspaces.com';

export async function GET(request: NextRequest) {
  try {
    const pdfUrl = request.nextUrl.searchParams.get('url');

    if (!pdfUrl) {
      return NextResponse.json(
        {
          success: false,
          message: 'PDF URL is required',
        },
        { status: 400 },
      );
    }

    const parsedUrl = new URL(pdfUrl);

    // Allow only the trusted PDF storage domain.
    if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== ALLOWED_HOST) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid PDF URL',
        },
        { status: 403 },
      );
    }

    // console.log('Downloading agenda PDF:', parsedUrl.href);

    const response = await fetch(parsedUrl.href, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: `PDF storage returned status ${response.status}`,
        },
        { status: response.status },
      );
    }

    const pdfBuffer = await response.arrayBuffer();

    if (pdfBuffer.byteLength === 0) {
      throw new Error('Downloaded PDF is empty');
    }

    // Validate PDF file signature.
    const signature = new TextDecoder().decode(pdfBuffer.slice(0, 5));

    if (signature !== '%PDF-') {
      throw new Error('Downloaded file is not a valid PDF');
    }

    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline; filename="agenda.pdf"',
        'Cache-Control': 'no-store',
        'Content-Length': String(pdfBuffer.byteLength),
      },
    });
  } catch (error) {
    // console.error('Agenda PDF proxy error:', error);

    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Unable to download agenda PDF',
      },
      { status: 500 },
    );
  }
}
