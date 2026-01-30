import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Next.js 15 Sample App
        </h1>
        
        <p className="text-center mb-8 text-gray-600">
          This app demonstrates patterns that need updating for Next.js 16
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <Link 
            href="/blog/example-post"
            className="border rounded-lg p-6 hover:bg-gray-50 transition"
          >
            <h2 className="text-xl font-semibold mb-2">Blog Post →</h2>
            <p className="text-gray-600">Dynamic route with params</p>
          </Link>

          <Link 
            href="/search?q=demo"
            className="border rounded-lg p-6 hover:bg-gray-50 transition"
          >
            <h2 className="text-xl font-semibold mb-2">Search →</h2>
            <p className="text-gray-600">Page with searchParams</p>
          </Link>

          <Link 
            href="/product/123"
            className="border rounded-lg p-6 hover:bg-gray-50 transition"
          >
            <h2 className="text-xl font-semibold mb-2">Product →</h2>
            <p className="text-gray-600">Another dynamic route</p>
          </Link>

          <Link 
            href="/shop"
            className="border rounded-lg p-6 hover:bg-gray-50 transition"
          >
            <h2 className="text-xl font-semibold mb-2">Shop →</h2>
            <p className="text-gray-600">Page with Image components</p>
          </Link>
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Version: Next.js 15.5.11</p>
          <p>This app needs upgrading to Next.js 16</p>
        </div>
      </div>
    </main>
  );
}
