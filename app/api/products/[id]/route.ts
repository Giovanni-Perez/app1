import { NextRequest } from "next/server";
import { updateSingleProduct, getAllProductByid } from "../dataSource";
import { NewProduct } from "../data";

interface RouteParams {
    params: Promise<{
        id: string
    }>
}

export async function GET(req: NextRequest, { params }: RouteParams) {
    const { id } = await params;
    const numeroId = Number(id);

    if (isNaN(numeroId)) {
        return Response.json({ error: "ID inválido" }, { status: 400 })
    }

    const producto = await getAllProductByid(numeroId);

    if (!producto) {
        return Response.json({ error: "Producto no encontrado" }, { status: 404 })
    }

    return Response.json(producto)
}

// PASO 10
// ✔ Qué hace: Recibo datos modificados que manda el servicio (Paso 9)
// ✔ Valido que el producto exista y llamo la función para actualizar
// ➡ SIGUIENTE: Ir a dataSource.ts → updateSingleProduct (Paso 11)
export async function PUT(req: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const body: NewProduct = await req.json();
        const numeroId = Number(id);

        console.log("📥 ID recibido:", numeroId);
        console.log("📦 Datos a actualizar:", body);

        if (isNaN(numeroId)) {
            return Response.json({ error: "ID inválido" }, { status: 400 })
        }

        const existe = await getAllProductByid(numeroId);
        console.log("🔍 Producto existe?", !!existe);
        
        if (!existe) {
            return Response.json({ error: "Producto no encontrado" }, { status: 404 })
        }

        const resultado = await updateSingleProduct(numeroId, body);
        console.log("💾 Resultado Supabase:", resultado);

        if (resultado.error) {
            console.error("❌ Error de Supabase:", resultado.error);
            return Response.json({ error: "Fallo al actualizar en base de datos" }, { status: 500 })
        }

        return Response.json(resultado.data?.[0])
    } catch (err) {
        console.error("🔥 Error completo en PUT /products/[id]:", err)
        return Response.json({ error: "Error interno del servidor" }, { status: 500 })
    }
}