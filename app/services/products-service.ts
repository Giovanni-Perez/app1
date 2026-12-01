"use server";

import { Product, NewProduct } from "@/app/api/products/data";
import { getAllProducts, getAllProductByid, createProduct, updateSingleProduct } from "@/app/api/products/dataSource";

export async function getProducts(): Promise<Product[]> {
  return await getAllProducts();
}

// PASO 4
export async function getProductById(id: number): Promise<Product | null> {
  return await getAllProductByid(id);
}

export async function searchProduct(q: string): Promise<Product[]> {
  const todos = await getAllProducts();
  const texto = q.toLowerCase();
  return todos.filter(p =>
    p.name.toLowerCase().includes(texto) ||
    p.brand?.toLowerCase().includes(texto)
  )
}

// PASO 14
export async function saveProduct(product: NewProduct): Promise<Product> {
  const nuevoProducto = await createProduct(product);
  if (!nuevoProducto) {
    throw new Error("Error al guardar el producto");
  }
  return nuevoProducto;
}

// PASO 9
export async function updateProduct(id: number, product: NewProduct): Promise<Product> {
  const resultado = await updateSingleProduct(id, product);
  if (resultado.error) {
    throw new Error("Error al actualizar producto");
  }
  return resultado.data?.[0] as Product;
}