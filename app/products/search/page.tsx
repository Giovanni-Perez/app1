import { Suspense } from "react";
import { getProducts, searchProduct } from  '@/app/services/products-service';
import { ProductCard } from "../ProductCard";
import { SearchBar } from "../SearchBar";

export default async function ProductsSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = q ? await searchProduct(q) : await getProducts();

  return (
    <section className="flex flex-col gap-6">
      <Suspense>
        <SearchBar />
      </Suspense>

      {products.length === 0 ? (
        <p>No se encontraron productos para "{q}".</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((Product) => (
            <ProductCard key={Product.id} Product={Product} />
          ))}
        </div>
      )}
    </section>
  );
}