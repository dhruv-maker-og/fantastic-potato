// Another dynamic route that needs updating

export default function ProductPage({ params }) {
  // Same issue - params needs to be awaited in Next.js 16
  const { id } = params;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Product #{id}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
          <span className="text-gray-400 text-6xl">📦</span>
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4">Product Details</h2>
          <p className="text-gray-600 mb-4">
            This page uses dynamic routing with the product ID: {id}
          </p>
          
          <div className="bg-red-50 border border-red-200 rounded p-4">
            <p className="text-sm font-semibold text-red-800">Breaking Change Alert</p>
            <p className="text-sm text-red-700 mt-1">
              The params prop must be awaited in Next.js 16
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
