import { NextRequest } from "next/server";
import { getAllProducts, createProduct } from "./dataSource";
import { NewProduct } from "./data";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const consulta = searchParams.get("q")?.toLowerCase() || "";
    const todosLosProductos = await getAllProducts();

    const resultado = consulta
        ? todosLosProductos.filter(p =>
            p.name.toLowerCase().includes(consulta) ||
            p.brand.toLowerCase().includes(consulta)
        )
        : todosLosProductos;

    return Response.json({ products: resultado });
}

// PASO 15
// ✔ Qué hace: Recibo el cuerpo del producto nuevo que manda el servicio (Paso 14)
// ✔ Llamo createProduct para que se guarde en Supabase
// ➡ SIGUIENTE: Ir a dataSource.ts → createProduct (Paso 16)
export async function POST(req: NextRequest) {
    try {
        const body: NewProduct = await req.json();
        const nuevoProducto = await createProduct(body);

        return Response.json({
            ok: true,
            product: nuevoProducto
        }, { status: 201 })

    } catch (err) {
        console.log("Error POST /products", err);
        return Response.json({
            ok: false,
            message: "No se pudo guardar el producto"
        }, { status: 500 })
    }
}