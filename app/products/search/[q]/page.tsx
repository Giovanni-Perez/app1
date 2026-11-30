/*
Se recibe el query de búsqueda 
y se manda a buscar al backend

/products/search?q=criterio-busqueda
*/
import { Product } from '@/app/api/products/data';
import { searchProduct } from  '@/app/services/products-service';
import { ProductQueryCard } from "./productQueryCard";

export default async function SearchProductPage({
  params,
}: {
  params: Promise<{ q: string }>
}) {
    const { q } = await params;
    console.log("Buscando: ", q);

    // Buscar al Backend
    const products = await searchProduct(q);

    if (!products?.length) {
      return(
        <div>
          <p>
            No se encontró ningún producto
          </p>
        </div>
      )
    }

  return (
    <div className="flex flex-wrap gap-4">
      {products.map((Product) => (
        <ProductQueryCard 
          key={Product.id} 
          Product={Product} 
        />
      ))}
    </div>
  );
}