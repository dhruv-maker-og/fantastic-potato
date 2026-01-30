// Next.js 15 pattern - params is synchronous
// In Next.js 16, params becomes async and must be awaited

export default function BlogPost({ params }) {
  // This will break in Next.js 16 - params needs to be awaited
  const { slug } = params;

  return (
    <article className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">
        Blog Post: {slug}
      </h1>
      
      <div className="prose">
        <p>This is a sample blog post demonstrating dynamic routes.</p>
        <p>
          In Next.js 15, the params prop is synchronous. 
          In Next.js 16, it becomes async and must be awaited.
        </p>
      </div>

      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded">
        <h3 className="font-semibold">⚠️ Breaking Change</h3>
        <p className="text-sm mt-2">
          This code needs to be updated to:
          <code className="block mt-2 p-2 bg-gray-100 rounded">
            const {`{ slug }`} = await params;
          </code>
        </p>
      </div>
    </article>
  );
}

export function generateStaticParams() {
  return [
    { slug: 'example-post' },
    { slug: 'another-post' },
  ];
}
