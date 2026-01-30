import Image from 'next/image';

// This page demonstrates Image component usage that changes in Next.js 16

export default function ShopPage({ searchParams }) {
  const category = searchParams.category || 'all';

  const products = [
    { id: 1, name: 'Product 1', image: 'https://example.com/product1.jpg' },
    { id: 2, name: 'Product 2', image: 'https://example.com/product2.jpg' },
    { id: 3, name: 'Product 3', image: 'https://example.com/product3.jpg' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Shop</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="border rounded-lg overflow-hidden">
            {/* In Next.js 15, loading='lazy' needs to be explicit */}
            {/* In Next.js 16, it's the default */}
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={300}
              loading="lazy"
              className="w-full"
            />
            <div className="p-4">
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-gray-600">$99.99</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-purple-50 border border-purple-200 rounded">
        <h3 className="font-semibold">📸 Image Component Changes</h3>
        <p className="text-sm mt-2">
          In Next.js 16, loading="lazy" is the default behavior.
          Also, searchParams is now async.
        </p>
      </div>
    </div>
  );
}
