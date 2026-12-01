'use client';
import Link from 'next/link';

export default function ProductCard({ product }: { product: any }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="w-80 bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="w-full h-52 bg-gray-100 flex items-center justify-center">
        <img
          src={product.cover}
          alt={product.name}
          className="max-w-full max-h-full w-auto h-auto object-contain p-2"
        />
      </div>

      <div className="p-5">
        <span className="text-sm text-blue-600 font-medium">{product.brand}</span>
        <h3 className="text-xl font-bold text-gray-800 mt-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mt-1">{product.description}</p>
        
        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-green-600">${product.price} {product.currency}</span>
          <span className="text-yellow-500">⭐ {product.rating}</span>
        </div>
        
        <div className="mt-4 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Ver detalles →
        </div>
      </div>
    </Link>
  );
}