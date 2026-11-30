// PASO 2
// ✔ Qué hace: Recibo la lista de productos, pinto la tabla, botón Editar y botón Nuevo
// ➡ SIGUIENTE A (EDITAR): Clic Editar → dashboard/products/[id]/page.tsx (Paso 3)
// ➡ SIGUIENTE B (NUEVO): Clic Nuevo → NewProduct.tsx (Paso 13)
import { getAllProducts } from "@/app/api/products/dataSource";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Button, TableContent } from "@heroui/react";
import Link from "next/link";

export default async function ProductsPage() {
    const productsData = await getAllProducts();

    return(
        <main className="p-6">
            <div className="flex-between items-center mb-8 gap-4">
                <h2 className="text-2xl font-bold">Productos</h2>
                <Link href="/dashboard/products/new">
                    <Button>Nuevo Producto</Button>
                </Link>
            </div>

            <Table>
                <TableContent>
                    <TableHeader>
                        <TableColumn isRowHeader>Nombre</TableColumn>
                        <TableColumn>Descripción</TableColumn>
                        <TableColumn>Marca</TableColumn>
                        <TableColumn>Precio / Divisa</TableColumn>
                        <TableColumn>Existencias</TableColumn>
                        <TableColumn>Acciones</TableColumn>
                    </TableHeader>
                    <TableBody>
                        {productsData.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell>{product.name}</TableCell>
                                <TableCell>{product.description}</TableCell>
                                <TableCell>{product.brand}</TableCell>
                                <TableCell>${product.price} {product.currency}</TableCell>
                                <TableCell>{product.stock}</TableCell>
                                <TableCell>
                                    <Link href={`/dashboard/products/${product.id}`}>
                                        <Button>Editar</Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </TableContent>
            </Table>
        </main>
    );
}