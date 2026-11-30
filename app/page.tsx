import ProductCard from "./ProductCard";
import { getAllProducts } from "@/app/api/products/dataSource";

export default async function Home() {
  const products = await getAllProducts();

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Tienda de Tecnología</h1>
        <p className="text-gray-500">Los mejores productos para ti</p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
        {products.map((producto) => (
          <ProductCard 
            key={producto.id} 
            product={producto}
          />
        ))}
      </div>
    </div>
  );
}