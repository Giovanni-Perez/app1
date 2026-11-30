// PASO 13
// ✔ Qué hace: Carga el MISMO ProductForm SIN producto, formulario VACÍO para crear
// ➡ SIGUIENTE: Ir a ProductForm.tsx → handleSubmit (Paso 7 reutilizado)(Product-service)
import { ProductForm } from "../components/ProductForm";

export default function NewProduct() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Nuevo Producto</h1>
      <ProductForm />
    </div>
  );
}