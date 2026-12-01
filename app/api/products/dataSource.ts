import { createClient } from "@/utils/supabase/server";
import { Product, NewProduct } from "./data";
import { cookies } from "next/headers";

// PASO 1
// ✔ Qué hace: Me conecto a Supabase, uso .select("*") para traer TODOS los registros de la tabla Products
// ➡ SIGUIENTE: Devuelve el arreglo → dashboard/products/page.tsx (Paso 2)
export async function getAllProducts(): Promise<Product[]> {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    const { data, error } = await supabase.from('Products').select("*");

    if (error) {
        console.error("Error al traer productos:", error);
        return [];
    }
    return (data || []) as Product[];
}

// PASO 5
// ✔ Qué hace: Busca SOLO el producto por id, uso .select("*") + .eq("id", id) en Supabase
// ➡ SIGUIENTE: Regresa el producto → vuelve a products‑service.ts recibe el producto y lo manda a la pagina de editar
export async function getAllProductByid(id: number): Promise<Product | null> {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    const { data, error } = await supabase
        .from("Products")
        .select("*")
        .eq("id", id)
        .limit(1);

    if (error) {
        console.error("Error al buscar producto por id", error);
        return null;
    }
    return data?.[0] ?? null;
}
// PASO 16
// ✔ Qué hace: Inserta el producto NUEVO en Supabase (el id lo genera automáticamente la base)
// ➡ SIGUIENTE: Regresa el producto creado → api/products/route.ts POST (Paso 15)
export async function createProduct(nuevoProducto: NewProduct): Promise<Product> {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    // ✅ NO le mandamos el id — Supabase lo genera automáticamente
    const { data, error } = await supabase
        .from("Products")
        .insert(nuevoProducto)
        .select()
        .single()

    if (error) {
        console.error("❌ Error al crear producto en Supabase:", error);
        throw error;
    }
    
    return data as Product;
}
    
// PASO 11
// ✔ Qué hace: Recibo el id + datos modificados, quito el campo que no existe y actualizo en Supabase
// ➡ SIGUIENTE: Devuelvo el resultado → api/products/[id]/route.ts PUT (Paso 10)
export async function updateSingleProduct(id: number, producto: Partial<Product>) {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    // ✅ Quito el campo "sold" que no existe en mi tabla de Supabase
    const { sold, ...datosSinCampoExtra } = producto;
    
    const { data, error } = await supabase
        .from("Products")
        .update(datosSinCampoExtra)  // ← Solo los campos que sí existen
        .eq("id", id)
        .select()

    if (error) {
        console.log("Error al actualizar en Supabase", error)
        return { error }
    }
    return { data }
}