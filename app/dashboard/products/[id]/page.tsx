// PASO 3
// ✔ Qué hace: Recibo el id desde la URL, llamo al servicio para pedir el producto a editar
// ➡ SIGUIENTE: Ir a products‑service.ts → getProductById (Paso 4)
import { getProductById } from "@/app/services/products-service";
import { ProductForm } from "../components/ProductForm";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function PaginaEditar({ params }: Props) {
    const { id } = await params;
    const productId = Number(id);

    const producto = await getProductById(productId);

    console.log("Producto que llega al formulario: ", producto)

    if (!producto) {
        return <p>Producto no encontrado</p>
    }

    // PASO 6
    // ✔ Qué hace: Le mando el producto encontrado al formulario para que se pre‑llene
    // ➡ SIGUIENTE: Ir a ProductForm.tsx (Paso 7)
    return (
        <div className="container mx-auto p-6">
            <h2>Editar Producto</h2>
            <ProductForm Product={producto} />
        </div>
    )
}