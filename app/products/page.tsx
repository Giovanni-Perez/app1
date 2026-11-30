import { Suspense } from "react";
// Traigo las funciones de mi servicio para leer la lista completa o la búsqueda
import { getProducts, searchProduct } from '@/app/services/products-service';
// Traigo los componentes que se van a mostrar: tarjeta de cada producto y la barra buscadora
import { ProductCard } from "./ProductCard";
import { SearchBar } from "./SearchBar";

// Es una página de servidor, se ejecuta antes de mandarla al navegador
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  // Leo el texto que se escribió en la barra de búsqueda (viene por la URL ?q=...)
  const { q } = await searchParams;

  // Si hay búsqueda activa llamo a searchProduct, si no pido la lista completa con getProducts
  const result = q ? await searchProduct(q) : await getProducts();

  // Si por alguna razón llega vacío, le asigno un arreglo vacío para que no se rompa la pantalla
  const products = result ?? [];

  return (
    <section className="flex flex-col gap-6">
      {/* Suspense: muestra algo de carga mientras se renderiza la barra de búsqueda */}
      <Suspense>
        <SearchBar />
      </Suspense>

      {/* Si NO hay productos que coincidan con la búsqueda, muestro un mensaje de aviso */}
      {products.length === 0 ? (
        <p>No se encontraron productos para "{q}".</p>
      ) : (
        // Si sí hay productos, los pinto en forma de rejilla con las tarjetas
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Recorro el arreglo de productos y dibujo una ProductCard por cada uno */}
          {products.map((Product) => (
            <ProductCard key={Product.id} Product={Product} />
          ))}
        </div>
      )}
    </section>
  );
}