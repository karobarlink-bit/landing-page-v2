// Leaves draft mode and returns to the same page, now showing published
// content. Linked from the "Previewing drafts" banner.

import { draftMode } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  (await draftMode()).disable();

  // Only redirect within this site.
  const target = request.nextUrl.searchParams.get('redirect') ?? '/articlenama';
  const path = target.startsWith('/') && !target.startsWith('//') ? target : '/articlenama';
  return NextResponse.redirect(new URL(path, request.url));
}
