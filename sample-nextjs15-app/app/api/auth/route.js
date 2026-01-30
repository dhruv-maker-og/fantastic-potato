import { cookies, headers } from 'next/headers';
import { NextResponse } from 'next/server';

// NEXT.js 15 pattern - needs to be converted to async for Next.js 16
export async function GET(request) {
  // This will break in Next.js 16 - cookies() needs to be awaited
  const cookieStore = cookies();
  const token = cookieStore.get('token');

  // This will also break - headers() needs to be awaited
  const headersList = headers();
  const userAgent = headersList.get('user-agent');

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      id: '123',
      name: 'Demo User',
      userAgent: userAgent
    }
  });
}

export async function POST(request) {
  const body = await request.json();
  
  // This pattern needs updating for Next.js 16
  const cookieStore = cookies();
  
  cookieStore.set('token', body.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7 // 1 week
  });

  return NextResponse.json({ success: true });
}
