// Next.js 15 pattern - searchParams is synchronous
// In Next.js 16, searchParams becomes async

export default function SearchPage({ searchParams }) {
  // This needs to be: const { q } = await searchParams;
  const query = searchParams.q || '';

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Search Results</h1>
      
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search..."
          defaultValue={query}
          className="w-full max-w-xl px-4 py-2 border rounded-lg"
        />
      </div>

      {query ? (
        <div>
          <p className="text-gray-600 mb-4">
            Showing results for: <strong>{query}</strong>
          </p>
          
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold">Sample Result 1</h3>
              <p className="text-gray-600">This matches your search query</p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold">Sample Result 2</h3>
              <p className="text-gray-600">Another matching result</p>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-gray-500">Enter a search query to see results</p>
      )}

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded">
        <h3 className="font-semibold">ℹ️ Note</h3>
        <p className="text-sm mt-2">
          In Next.js 16, searchParams becomes async:
          <code className="block mt-2 p-2 bg-white rounded">
            const {`{ q }`} = await searchParams;
          </code>
        </p>
      </div>
    </div>
  );
}
