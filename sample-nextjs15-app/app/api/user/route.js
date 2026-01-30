import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Another file using the old cookies() pattern
export async function GET() {
  // Needs to be: const cookieStore = await cookies();
  const cookieStore = cookies();
  const userId = cookieStore.get('userId');

  // Simulated fetch - caching behavior changes in Next.js 16
  const response = await fetch('https://api.example.com/user/' + userId?.value, {
    // In Next.js 16, we need to be explicit about caching
    // This defaults to cache in Next.js 15 but changes in 16
  });

  const userData = await response.json();

  return NextResponse.json(userData);
}
