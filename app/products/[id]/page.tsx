import { notFound } from "next/navigation";
import Link from "next/link";
// Componente que se encarga de mostrar la información completa del producto
import { ProductCardInfo } from "@/app/products/ProductCardInfo";

// Recibo el id que viene en la URL, por ejemplo /products/7
interface Props {
  params: Promise<{ id: string }>;
}

// Página de servidor para mostrar el detalle de un solo producto
export default async function ProductDetailPage({ params }: Props) {
  // Obtengo el id de la dirección
  const { id } = await params;

  // Hago fetch a mi ruta GET /api/products/{id} para pedir la información del producto guardado en Supabase
  // cache:"no-store" para que siempre me traiga la información actualizada de la base
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/products/${id}`, {
    cache: "no-store",
  });

  // Si la respuesta sale mal (ej: el producto no existe), mando a la página de error 404 notFound
  if (!res.ok) notFound();

  // Guardo los datos que me regresa la API en la variable product
  const product = await res.json();

  // Envío el producto al componente ProductCardInfo para que lo muestre en pantalla
  return (
    <div className="container mx-auto p-4 sm:p-6">
      
      {/* Botón para regresar a la lista de productos */}
      <Link 
        href="/products"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
      >
        <span>←</span>
        <span>Regresar a Productos</span>
      </Link>
      
      <ProductCardInfo Product={product} />
    </div>
  );
}