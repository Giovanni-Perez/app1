"use server";

import { revalidatePath } from "next/cache";
import { saveProduct, updateProduct } from "@/app/services/products-service";
import { NewProduct } from "@/app/api/products/data";

export async function crearProducto(datos: NewProduct) {
  try {
    await saveProduct(datos);
    revalidatePath("/dashboard/products");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
}

export async function editarProducto(id: number, datos: NewProduct) {
  try {
    await updateProduct(id, datos);
    revalidatePath("/dashboard/products");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
}